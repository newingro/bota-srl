import { randomInt, timingSafeEqual } from 'node:crypto';
import { run } from './db';
import { hmac, randomToken, sha256 } from './security';

/**
 * Verifica «Non sono un robot» dei moduli (preventivo, newsletter), in due livelli:
 *
 * A. Proof-of-work, sempre attivo e invisibile (nessun servizio esterno, nessun cookie):
 *    1. al primo contatto con il modulo il browser chiede una sfida a /api/verifica: un hash
 *       SHA-256 di salt + numero segreto, firmato con APP_SECRET;
 *    2. il browser trova il numero provando gli hash (meno di un secondo) e lo invia con il
 *       modulo nel campo nascosto `hc`;
 *    3. il server controlla firma, scadenza, tempo minimo, soluzione e che la sfida non sia già
 *       stata usata. I bot che inviano il modulo direttamente vengono scartati.
 *
 * B. Google reCAPTCHA v2 («Non sono un robot»), attivo solo se sono impostate le variabili
 *    RECAPTCHA_SITE_KEY e RECAPTCHA_SECRET_KEY. All'invio del modulo si apre una finestra con
 *    la casella di Google; il token (campo `rc`) viene controllato con l'API siteverify.
 *    Senza chiavi la finestra mostra una casella interna e resta attivo solo il livello A.
 */
export const POW_MAX = 50_000;
/** Tempo minimo tra la sfida e l'invio: nessuna persona compila un modulo in meno tempo. */
export const MIN_AGE_MS = 3_000;
const MAX_AGE_MS = 30 * 60_000;

const signature = (salt: string, challenge: string) => hmac(`pow:${salt}:${challenge}`);

export function createChallenge() {
  const salt = `${randomToken(12)}.${Date.now()}`;
  const challenge = sha256(salt + randomInt(1_000, POW_MAX));
  return { algorithm: 'SHA-256', salt, challenge, max: POW_MAX, signature: signature(salt, challenge) };
}

export type HumanFail = 'missing' | 'invalid' | 'expired' | 'too_fast' | 'reused';

export type HumanCheckFail = HumanFail | 'captcha';

export const humanMessages: Record<HumanCheckFail, string> = {
  missing: 'Conferma di non essere un robot prima di inviare.',
  invalid: 'Verifica non riuscita: invia di nuovo e conferma «Non sono un robot».',
  expired: 'La verifica è scaduta: invia di nuovo e conferma «Non sono un robot».',
  too_fast: 'Invio troppo rapido: attendi qualche secondo e riprova.',
  reused: 'Verifica già usata: invia di nuovo e conferma «Non sono un robot».',
  captcha: 'Verifica «Non sono un robot» non riuscita: invia di nuovo e riprova.',
};

/* ---- Google reCAPTCHA v2 (facoltativo) ---------------------------------------------- */

const recaptchaKeys = () => {
  const site = (process.env.RECAPTCHA_SITE_KEY || '').trim();
  const secret = (process.env.RECAPTCHA_SECRET_KEY || '').trim();
  return site && secret ? { site, secret } : null;
};

/** Chiave pubblica di reCAPTCHA per il browser, o null se Google non è configurato. */
export const recaptchaSiteKey = () => recaptchaKeys()?.site ?? null;

/** Domini da cui accettiamo le verifiche di Google (sito, www e admin; localhost in sviluppo). */
function allowedHosts() {
  const hosts = new Set(['localhost', '127.0.0.1']);
  for (const url of [process.env.SITE_URL || 'https://bota.srl', process.env.ADMIN_URL || '']) {
    try {
      const h = new URL(url).hostname.toLowerCase();
      hosts.add(h);
      hosts.add(h.startsWith('www.') ? h.slice(4) : `www.${h}`);
    } catch {
      /* URL non impostato */
    }
  }
  // Chiavi di prova pubbliche di Google: mai in produzione
  if (process.env.VERCEL_ENV !== 'production') hosts.add('testkey.google.com');
  return hosts;
}

async function verifyRecaptcha(secret: string, token: string): Promise<boolean> {
  if (!token || token.length > 4000) return false;
  try {
    const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(6000),
    });
    const data = (await res.json()) as { success?: boolean; hostname?: string; 'error-codes'?: string[] };
    if (!data.success) {
      console.warn('[verifica] reCAPTCHA rifiutato:', (data['error-codes'] || []).join(', ') || 'senza codice');
      return false;
    }
    if (data.hostname && !allowedHosts().has(data.hostname.toLowerCase())) {
      console.warn('[verifica] reCAPTCHA da dominio non previsto:', data.hostname);
      return false;
    }
    return true;
  } catch (err) {
    // Google non raggiungibile: non perdiamo la richiesta, il proof-of-work resta valido
    console.error('[verifica] reCAPTCHA non raggiungibile:', (err as Error).message);
    return true;
  }
}

/** Controllo completo del modulo: proof-of-work e, se configurato, Google reCAPTCHA. */
export async function checkHuman(form: FormData): Promise<{ ok: true } | { ok: false; reason: HumanCheckFail }> {
  const keys = recaptchaKeys();
  if (keys) {
    const token = String(form.get('rc') || form.get('g-recaptcha-response') || '');
    if (!token) return { ok: false, reason: 'missing' };
    if (!(await verifyRecaptcha(keys.secret, token))) return { ok: false, reason: 'captcha' };
  }
  return verifyHuman(form.get('hc'));
}

function sameText(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Controlla il campo `hc` inviato dal modulo. La sfida vale una sola volta. */
export async function verifyHuman(raw: FormDataEntryValue | null): Promise<{ ok: true } | { ok: false; reason: HumanFail }> {
  let p: { salt?: unknown; challenge?: unknown; number?: unknown; signature?: unknown };
  try {
    p = JSON.parse(String(raw ?? '').slice(0, 600));
  } catch {
    return { ok: false, reason: 'missing' };
  }
  const { salt, challenge, number, signature: sig } = p ?? {};
  if (typeof salt !== 'string' || typeof challenge !== 'string' || typeof sig !== 'string') return { ok: false, reason: 'missing' };
  if (!sameText(signature(salt, challenge), sig)) return { ok: false, reason: 'invalid' };

  const issued = Number(salt.split('.')[1]);
  const age = Date.now() - issued;
  if (!Number.isFinite(issued) || age > MAX_AGE_MS) return { ok: false, reason: 'expired' };
  if (age < MIN_AGE_MS) return { ok: false, reason: 'too_fast' };
  if (!Number.isInteger(number) || (number as number) < 0 || (number as number) > POW_MAX) return { ok: false, reason: 'invalid' };
  if (sha256(salt + number) !== challenge) return { ok: false, reason: 'invalid' };

  const now = Math.floor(Date.now() / 1000);
  const { changes } = await run('INSERT INTO human_checks(id, exp) VALUES (?, ?) ON CONFLICT(id) DO NOTHING', [
    sha256(salt),
    Math.ceil((issued + MAX_AGE_MS) / 1000),
  ]);
  if (!changes) return { ok: false, reason: 'reused' };
  // Pulizia delle sfide scadute, ogni tanto
  if (Math.random() < 0.1) await run('DELETE FROM human_checks WHERE exp < ?', [now]).catch(() => {});
  return { ok: true };
}

/** Link nei testi liberi: quasi sempre spam (pubblicità, phishing). */
const LINK_RE = /https?:\/\/|www\.|\[url|<a\s/i;
export const hasLink = (...values: string[]) => values.some((v) => LINK_RE.test(v));
