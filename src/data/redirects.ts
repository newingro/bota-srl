/**
 * Vecchi indirizzi del sito WordPress → pagine nuove (redirect 301, per non perdere
 * le posizioni su Google). Usati dalla pagina jolly `src/pages/[...path].astro`,
 * quindi valgono solo per indirizzi che nel sito nuovo non esistono.
 * Percorsi senza barra finale e in minuscolo. Controllare in Search Console
 * (Indicizzazione → Pagine → "Non trovata (404)") e aggiungere qui quelli mancanti.
 */
const S = '/servizi/';
const exact: Record<string, string> = {
  '/home': '/',
  '/homepage': '/',
  '/chi-siamo-2': '/chi-siamo/',
  '/azienda': '/chi-siamo/',
  '/about': '/chi-siamo/',
  '/lavori-svolti': '/lavori/',
  '/i-nostri-lavori': '/lavori/',
  '/realizzazioni': '/lavori/',
  '/ultime-realizzazioni': '/lavori/',
  '/portfolio': '/lavori/',
  '/progetti': '/lavori/',
  '/gallery': '/lavori/',
  '/galleria': '/lavori/',
  '/contattaci': '/contatti/',
  '/contatto': '/contatti/',
  '/preventivo': '/contatti/#preventivo',
  '/preventivo-gratuito': '/contatti/#preventivo',
  '/richiedi-preventivo': '/contatti/#preventivo',
  '/ristrutturazioni-chiavi-in-mano': `${S}ristrutturazioni-chiavi-in-mano/`,
  '/efficientamento-energetico': `${S}efficientamento-energetico/`,
  '/privacy': '/privacy-policy/',
  '/informativa-privacy': '/privacy-policy/',
  '/cookie': '/cookie-policy/',
  '/cookies': '/cookie-policy/',
  '/cookie-policy-ue': '/cookie-policy/',
};

/** Servizi del vecchio menu (con o senza /servizi/ davanti) → ancore della pagina Servizi */
const services: Record<string, string> = {
  ristrutturazioni: 'ristrutturazioni',
  ristrutturazione: 'ristrutturazioni',
  'rifacimento-tetti': 'ristrutturazione-tetti',
  'ristrutturazione-tetti': 'ristrutturazione-tetti',
  tetti: 'ristrutturazione-tetti',
  cartongesso: 'cartongesso',
  tinteggiature: 'tinteggiature',
  tinteggiatura: 'tinteggiature',
  facciate: 'restauro-facciate',
  'rifacimento-facciate': 'restauro-facciate',
  'restauro-facciate': 'restauro-facciate',
  'linee-vita': 'linee-vita',
  'linea-vita': 'linee-vita',
};

const patterns: [RegExp, string][] = [
  [/^\/(portfolio|portfolio-item|portfolio_page|progetti|project|projects|lavori-svolti|lavori-svolti-2)\/.+/, '/lavori/'],
  [/^\/(category|tag|author)\//, '/'],
];

export function findRedirect(pathname: string): string | undefined {
  let p: string;
  try {
    p = decodeURIComponent(pathname).toLowerCase();
  } catch {
    p = pathname.toLowerCase();
  }
  p = p.replace(/\/+$/, '') || '/';
  if (exact[p]) return exact[p];
  const svc = p.replace(/^\/servizi\//, '/').slice(1);
  if (services[svc]) return `${S}#${services[svc]}`;
  for (const [re, to] of patterns) if (re.test(p)) return to;
  return undefined;
}
