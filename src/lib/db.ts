import { createClient, type Client, type InValue } from '@libsql/client';
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Database libSQL/SQLite.
 * - In locale: file `.data/bota.db` (nessuna configurazione necessaria).
 * - In produzione: Turso (DATABASE_URL / DATABASE_AUTH_TOKEN, oppure le variabili create
 *   dall'integrazione Turso di Vercel: DATABASE_TURSO_DATABASE_URL / DATABASE_TURSO_AUTH_TOKEN).
 * - Preview su Vercel senza database: MODALITÀ DEMO. Copia del database di esempio
 *   (demo/bota-demo.db) nella cartella temporanea: tutto funziona, ma le modifiche
 *   non sono permanenti.
 */
let client: Client | null = null;
let migrated: Promise<void> | null = null;

const remoteUrl = () =>
  process.env.DATABASE_URL || process.env.TURSO_DATABASE_URL || process.env.DATABASE_TURSO_DATABASE_URL || '';
const remoteToken = () =>
  process.env.DATABASE_AUTH_TOKEN || process.env.TURSO_AUTH_TOKEN || process.env.DATABASE_TURSO_AUTH_TOKEN || undefined;
export const isDemoMode = () => !remoteUrl() && !!process.env.VERCEL;

function getClient(): Client {
  if (client) return client;
  let url = remoteUrl();
  if (!url && process.env.VERCEL) {
    const target = '/tmp/bota-demo.db';
    const demo = join(process.cwd(), 'demo/bota-demo.db');
    if (!existsSync(target) && existsSync(demo)) copyFileSync(demo, target);
    url = `file:${target}`;
  }
  if (!url) {
    mkdirSync('.data', { recursive: true });
    url = 'file:.data/bota.db';
  }
  client = createClient({ url, authToken: remoteToken() });
  return client;
}

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    comune TEXT,
    service TEXT,
    message TEXT,
    timing TEXT,
    contact_pref TEXT,
    status TEXT NOT NULL DEFAULT 'nuova',
    notes TEXT,
    source_page TEXT,
    utm_source TEXT, utm_medium TEXT, utm_campaign TEXT, gclid TEXT,
    privacy_ack INTEGER NOT NULL DEFAULT 0,
    newsletter_optin INTEGER NOT NULL DEFAULT 0,
    notify_status TEXT,
    autoreply_status TEXT,
    ip_hash TEXT,
    user_agent TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS leads_status ON leads(status, created_at)`,
  `CREATE TABLE IF NOT EXISTS works (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    service TEXT,
    location TEXT,
    year TEXT,
    duration TEXT,
    client_type TEXT,
    summary TEXT,
    challenge TEXT,
    solution TEXT,
    result TEXT,
    cover_image_id INTEGER,
    status TEXT NOT NULL DEFAULT 'draft',
    featured INTEGER NOT NULL DEFAULT 0,
    is_example INTEGER NOT NULL DEFAULT 0,
    sort INTEGER NOT NULL DEFAULT 0,
    seo_title TEXT,
    seo_description TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    published_at TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS images (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    work_id INTEGER REFERENCES works(id) ON DELETE CASCADE,
    alt TEXT NOT NULL DEFAULT '',
    phase TEXT NOT NULL DEFAULT '',
    width INTEGER NOT NULL,
    height INTEGER NOT NULL,
    variants TEXT NOT NULL,
    sort INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE INDEX IF NOT EXISTS images_work ON images(work_id, sort)`,
  `CREATE TABLE IF NOT EXISTS subscribers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    name TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    token TEXT NOT NULL,
    source TEXT,
    consent_text TEXT NOT NULL,
    consent_version TEXT NOT NULL,
    consent_ip TEXT,
    consent_ua TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    confirmed_at TEXT,
    confirmed_ip TEXT,
    unsubscribed_at TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS campaigns (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    subject TEXT NOT NULL,
    preheader TEXT,
    title TEXT,
    body TEXT,
    coupon_code TEXT,
    coupon_text TEXT,
    coupon_expiry TEXT,
    cta_label TEXT,
    cta_url TEXT,
    status TEXT NOT NULL DEFAULT 'draft',
    recipients INTEGER NOT NULL DEFAULT 0,
    sent_count INTEGER NOT NULL DEFAULT 0,
    failed_count INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    sent_at TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS campaign_sends (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    campaign_id INTEGER NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
    subscriber_id INTEGER NOT NULL,
    email TEXT NOT NULL,
    status TEXT NOT NULL,
    error TEXT,
    sent_at TEXT NOT NULL DEFAULT (datetime('now')),
    UNIQUE(campaign_id, subscriber_id)
  )`,
  `CREATE TABLE IF NOT EXISTS consent_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    consent_id TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    version TEXT,
    choices TEXT NOT NULL,
    action TEXT,
    url TEXT,
    ip_trunc TEXT,
    user_agent TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS consent_id ON consent_log(consent_id)`,
  `CREATE TABLE IF NOT EXISTS admin_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    name TEXT,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    last_login_at TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    expires_at TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  )`,
  `CREATE TABLE IF NOT EXISTS rate_limits (
    key TEXT PRIMARY KEY,
    count INTEGER NOT NULL,
    window_start INTEGER NOT NULL
  )`,
  // Sfide «Non sono un robot» già usate (vedi src/lib/human.ts)
  `CREATE TABLE IF NOT EXISTS human_checks (
    id TEXT PRIMARY KEY,
    exp INTEGER NOT NULL
  )`,
];

async function migrate() {
  const c = getClient();
  await c.execute('PRAGMA foreign_keys = ON').catch(() => {});
  // Una sola richiesta per tutte le tabelle (importante con il database remoto)
  await c.batch(SCHEMA.map((sql) => ({ sql, args: [] })), 'write');
  await bootstrapAdmin(c);
  await seedWorks(c);
}

/**
 * Inserisce i lavori reali di src/data/seed-works.ts una sola volta per ogni SEED_VERSION.
 * Tutto in un'unica transazione: o entra tutto o niente. I lavori già presenti (stesso slug)
 * non vengono toccati, così le modifiche fatte dal gestionale restano.
 */
async function seedWorks(c: Client) {
  try {
    const { SEED_VERSION, SEED_WORKS } = await import('../data/seed-works');
    const done = await c.execute({ sql: 'SELECT value FROM settings WHERE key = ?', args: ['seed_works'] });
    if (String(done.rows[0]?.value ?? '') === SEED_VERSION) return;
    const existing = new Set((await c.execute('SELECT slug FROM works')).rows.map((r) => String(r.slug)));
    const todo = SEED_WORKS.filter((w) => !existing.has(w.slug));
    const stmts: { sql: string; args: InValue[] }[] = [];
    for (const w of todo) {
      stmts.push({
        sql: `INSERT INTO works(slug, title, service, location, year, summary, challenge, solution, result,
                status, featured, sort, seo_title, seo_description, published_at)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'published', ?, ?, ?, ?, ?)`,
        args: [w.slug, w.title, w.service, w.location, w.year, w.summary, w.challenge, w.solution, w.result,
          w.featured, w.sort, w.seo_title, w.seo_description, new Date().toISOString()],
      });
      w.images.forEach((img, i) =>
        stmts.push({
          sql: `INSERT INTO images(work_id, alt, phase, width, height, variants, sort)
                SELECT id, ?, ?, ?, ?, ?, ? FROM works WHERE slug = ?`,
          args: [img.alt, img.phase, img.width, img.height, JSON.stringify(img.variants), i, w.slug],
        }),
      );
      stmts.push({
        sql: 'UPDATE works SET cover_image_id = (SELECT id FROM images WHERE work_id = works.id AND sort = ?) WHERE slug = ?',
        args: [w.cover, w.slug],
      });
    }
    stmts.push({
      sql: `INSERT INTO settings(key, value) VALUES ('seed_works', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
      args: [SEED_VERSION],
    });
    await c.batch(stmts, 'write');
    if (todo.length) console.info(`[lavori] inseriti ${todo.length} lavori con foto`);
  } catch (err) {
    // Mai bloccare il sito per questo: al prossimo avvio riprova
    console.error('[lavori] inserimento non riuscito', err);
  }
}

/**
 * Accesso al gestionale da variabili d'ambiente (Vercel): ADMIN_EMAIL + ADMIN_PASSWORD.
 * - Primo avvio con database vuoto: crea l'utente.
 * - Ripristino (email/password dimenticate): impostare su Vercel la nuova ADMIN_EMAIL e
 *   ADMIN_PASSWORD, poi ADMIN_RESET con un valore nuovo (es. la data di oggi) e ripubblicare.
 *   L'utente viene creato o la sua password reimpostata UNA sola volta per ogni valore di
 *   ADMIN_RESET; tutte le sessioni aperte vengono chiuse. Gli altri utenti restano.
 * Gli altri utenti e i cambi password si gestiscono dalla pagina "Account" del gestionale.
 */
async function bootstrapAdmin(c: Client) {
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';
  if (!email || password.length < 10) return;
  const r = await c.execute('SELECT COUNT(*) AS n FROM admin_users');
  const empty = Number(r.rows[0]?.n ?? 0) === 0;
  const reset = (process.env.ADMIN_RESET || '').trim();
  let doReset = false;
  if (reset && !empty) {
    const done = await c.execute({ sql: 'SELECT value FROM settings WHERE key = ?', args: ['admin_reset'] });
    doReset = String(done.rows[0]?.value ?? '') !== reset;
  }
  if (!empty && !doReset) return;
  const { hashPassword } = await import('./security');
  const hash = await hashPassword(password);
  await c.batch(
    [
      {
        sql: `INSERT INTO admin_users(email, name, password_hash) VALUES (?, 'Amministratore', ?)
              ON CONFLICT(email) DO UPDATE SET password_hash = excluded.password_hash`,
        args: [email, hash],
      },
      ...(reset
        ? [
            { sql: 'DELETE FROM sessions', args: [] },
            {
              sql: `INSERT INTO settings(key, value) VALUES ('admin_reset', ?)
                    ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
              args: [reset],
            },
          ]
        : []),
    ],
    'write',
  );
  if (doReset) console.info('[admin] accesso ripristinato da ADMIN_RESET');
}

export async function db(): Promise<Client> {
  const c = getClient();
  if (!migrated) migrated = migrate();
  await migrated;
  return c;
}

export type Row = Record<string, unknown>;

export async function all<T = Row>(sql: string, args: InValue[] = []): Promise<T[]> {
  const res = await (await db()).execute({ sql, args });
  return res.rows.map((r) => ({ ...r })) as T[];
}

export async function get<T = Row>(sql: string, args: InValue[] = []): Promise<T | undefined> {
  return (await all<T>(sql, args))[0];
}

export async function run(sql: string, args: InValue[] = []) {
  const res = await (await db()).execute({ sql, args });
  return { lastId: Number(res.lastInsertRowid ?? 0), changes: res.rowsAffected };
}
