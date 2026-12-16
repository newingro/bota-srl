import type { APIRoute } from 'astro';
import { createChallenge, recaptchaSiteKey } from '../../lib/human';

export const prerender = false;

/**
 * Sfida per la verifica «Non sono un robot» dei moduli (vedi src/lib/human.ts), con la chiave
 * pubblica di Google reCAPTCHA se configurata (così anche le pagine statiche la ricevono).
 */
export const GET: APIRoute = () =>
  new Response(JSON.stringify({ ...createChallenge(), recaptcha: recaptchaSiteKey() }), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
    },
  });
