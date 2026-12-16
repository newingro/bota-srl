import type { APIRoute } from 'astro';
import { createChallenge } from '../../lib/human';

export const prerender = false;

/** Sfida per la casella «Non sono un robot» dei moduli (vedi src/lib/human.ts). */
export const GET: APIRoute = () =>
  new Response(JSON.stringify(createChallenge()), {
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex',
    },
  });
