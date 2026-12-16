import { randomInt, timingSafeEqual } from 'node:crypto';
import { run } from './db';
import { hmac, randomToken, sha256 } from './security';

/**
 * Verifica «Non sono un robot» senza servizi esterni e senza cookie (proof-of-work).
 * 1. Il browser chiede una sfida a /api/verifica: un hash SHA-256 di salt + numero segreto,
 *    firmato con APP_SECRET.
 * 2. Quando l'utente spunta la casella, il browser trova il numero provando gli hash (meno di
 *    un secondo) e lo invia insieme al modulo nel campo nascosto `hc`.
 * 3. Il server controlla firma, scadenza, tempo minimo dalla sfida, soluzione e che la sfida
 *    non sia già stata usata. I bot che inviano il modulo direttamente vengono scartati.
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

export const humanMessages: Record<HumanFail, string> = {
  missing: 'Spunta la casella «Non sono un robot» prima di inviare.',
  invalid: 'Verifica non riuscita: spunta di nuovo «Non sono un robot».',
  expired: 'La verifica è scaduta: spunta di nuovo «Non sono un robot».',
  too_fast: 'Invio troppo rapido: attendi qualche secondo e riprova.',
  reused: 'Verifica già usata: spunta di nuovo «Non sono un robot».',
};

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
