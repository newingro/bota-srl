/**
 * Verifica «Non sono un robot» dei moduli (controllo lato server in src/lib/human.ts).
 *
 * Flusso: l'utente compila il modulo e preme «Invia» → si apre una finestra con la casella
 * «Non sono un robot» (Google reCAPTCHA se configurato, altrimenti una casella interna) →
 * appena la verifica riesce la finestra si chiude e il modulo parte da solo.
 *
 * In background, al primo contatto con il modulo, il browser risolve anche una piccola sfida
 * proof-of-work (invisibile): quando l'utente arriva alla finestra di solito è già pronta.
 * Lo script di Google viene caricato solo all'apertura della finestra.
 */
type Challenge = { salt: string; challenge: string; max: number; signature: string; recaptcha: string | null };
type Solution = Challenge & { number: number; receivedAt: number };

interface Grecaptcha {
  render(el: HTMLElement, opts: Record<string, unknown>): number;
  reset(id?: number): void;
}
declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
    __botaRecaptchaReady?: () => void;
  }
}

const MIN_AGE_MS = 3_200; // un po' più del minimo richiesto dal server
const TOKEN_TTL_MS = 100_000; // i token di Google valgono 2 minuti
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const toBytes = (hex: string) => new Uint8Array(hex.match(/../g)!.map((h) => parseInt(h, 16)));

async function solve(c: Challenge): Promise<number | null> {
  const enc = new TextEncoder();
  const target = toBytes(c.challenge);
  const same = (buf: ArrayBuffer) => {
    const a = new Uint8Array(buf);
    for (let i = 0; i < a.length; i++) if (a[i] !== target[i]) return false;
    return true;
  };
  const BATCH = 1000;
  for (let start = 0; start <= c.max; start += BATCH) {
    const end = Math.min(start + BATCH, c.max + 1);
    const jobs: Promise<ArrayBuffer>[] = [];
    for (let n = start; n < end; n++) jobs.push(crypto.subtle.digest('SHA-256', enc.encode(c.salt + n)));
    const hashes = await Promise.all(jobs);
    const i = hashes.findIndex(same);
    if (i >= 0) return start + i;
  }
  return null;
}

async function fetchAndSolve(): Promise<Solution> {
  const res = await fetch('/api/verifica', { headers: { Accept: 'application/json' }, cache: 'no-store' });
  if (!res.ok) throw new Error('verifica non disponibile');
  const c = (await res.json()) as Challenge;
  // Orologio del browser (non quello del server, che può essere diverso)
  const receivedAt = Date.now();
  const number = await solve(c);
  if (number === null) throw new Error('verifica non riuscita');
  return { ...c, number, receivedAt };
}

/** Carica Google reCAPTCHA una sola volta per pagina. */
let recaptchaLoader: Promise<Grecaptcha> | null = null;
function loadRecaptcha(): Promise<Grecaptcha> {
  if (window.grecaptcha?.render) return Promise.resolve(window.grecaptcha);
  if (!recaptchaLoader) {
    recaptchaLoader = new Promise<Grecaptcha>((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('timeout')), 15_000);
      window.__botaRecaptchaReady = () => {
        clearTimeout(timer);
        resolve(window.grecaptcha!);
      };
      const s = document.createElement('script');
      s.src = 'https://www.google.com/recaptcha/api.js?render=explicit&hl=it&onload=__botaRecaptchaReady';
      s.async = true;
      s.onerror = () => {
        clearTimeout(timer);
        s.remove();
        reject(new Error('caricamento non riuscito'));
      };
      document.head.appendChild(s);
    });
    recaptchaLoader.catch(() => (recaptchaLoader = null));
  }
  return recaptchaLoader;
}

export function setupHumanCheck(form: HTMLFormElement) {
  const root = form.querySelector<HTMLElement>('[data-human]');
  const dialog = root?.querySelector<HTMLDialogElement>('dialog');
  const hc = form.elements.namedItem('hc') as HTMLInputElement | null;
  const rc = form.elements.namedItem('rc') as HTMLInputElement | null;
  if (!root || !dialog || !hc || !rc) return null;
  const $ = <T extends HTMLElement>(sel: string) => dialog.querySelector<T>(sel)!;
  const box = $<HTMLInputElement>('[data-human-box]');
  const google = $<HTMLElement>('[data-human-google]');
  const stateEl = $<HTMLElement>('[data-human-state]');
  const errEl = $<HTMLElement>('[data-human-err]');

  let pending: Promise<Solution> | null = null;
  let solution: Solution | null = null;
  let widgetId: number | null = null;
  let verifiedAt = 0;
  let settle: ((ok: boolean) => void) | null = null;
  let completing = false;

  const setMode = (m: 'loading' | 'own' | 'google' | 'error') => (dialog.dataset.mode = m);
  const setState = (s: 'idle' | 'busy' | 'ok', text = '') => {
    dialog.dataset.state = s;
    stateEl.textContent = text;
  };
  const setError = (msg: string) => (errEl.textContent = msg);
  const start = () => {
    if (!pending) {
      pending = fetchAndSolve();
      pending.catch(() => (pending = null));
    }
    return pending;
  };
  const isVerified = () =>
    !!hc.value && !!solution && (!solution.recaptcha || (!!rc.value && Date.now() - verifiedAt < TOKEN_TTL_MS));

  // Prepara la sfida al primo contatto con il modulo
  form.addEventListener('focusin', () => void start(), { once: true });
  form.addEventListener('pointerdown', () => void start(), { once: true });

  async function prepare() {
    setError('');
    setState('idle');
    setMode('loading');
    let c: Solution;
    try {
      c = await start();
    } catch {
      setMode('error');
      setError('Verifica non disponibile: controlla la connessione e riprova, oppure chiamaci al 055 293285.');
      return;
    }
    if (!dialog.open) return;
    if (!c.recaptcha) {
      setMode('own');
      box.checked = false;
      box.focus();
      return;
    }
    try {
      const g = await loadRecaptcha();
      if (!dialog.open) return;
      setMode('google');
      rc.value = '';
      if (widgetId === null) {
        widgetId = g.render(google, {
          sitekey: c.recaptcha,
          hl: 'it',
          size: google.clientWidth && google.clientWidth < 304 ? 'compact' : 'normal',
          callback: (token: string) => {
            rc.value = token;
            void complete();
          },
          'expired-callback': () => {
            rc.value = '';
            setState('idle');
            setError('La verifica è scaduta: spunta di nuovo la casella.');
          },
          'error-callback': () => setError('Problema di connessione con Google: riprova tra poco.'),
        });
      } else {
        g.reset(widgetId);
      }
    } catch {
      setMode('error');
      setError(
        'Non riusciamo a caricare la verifica di Google. Disattiva eventuali blocchi della pubblicità per questo sito e riprova, oppure chiamaci al 055 293285.',
      );
    }
  }

  /** Casella spuntata (nostra o di Google): completa la sfida in background e invia. */
  async function complete() {
    if (completing) return;
    completing = true;
    setError('');
    setState('busy', 'Verifica in corso…');
    try {
      solution = await start();
      hc.value = JSON.stringify({
        salt: solution.salt,
        challenge: solution.challenge,
        number: solution.number,
        signature: solution.signature,
      });
      const wait = solution.receivedAt + MIN_AGE_MS - Date.now();
      if (wait > 0) await sleep(wait);
      verifiedAt = Date.now();
      setState('ok', 'Verificato! Invio in corso…');
      await sleep(500);
      if (dialog.open) dialog.close();
    } catch {
      box.checked = false;
      hc.value = '';
      setState('idle');
      setError('Verifica non riuscita: controlla la connessione e riprova.');
    } finally {
      completing = false;
    }
  }

  box.addEventListener('change', () => {
    if (box.checked) void complete();
    else if (!completing) setState('idle');
  });
  dialog.querySelectorAll('[data-human-close]').forEach((b) => b.addEventListener('click', () => dialog.close()));
  dialog.querySelector('[data-human-retry]')?.addEventListener('click', () => void prepare());
  // Chiusura (verifica riuscita, «Annulla», tasto Esc): risponde al modulo
  dialog.addEventListener('close', () => {
    const done = settle;
    settle = null;
    done?.(isVerified());
  });

  return {
    /**
     * Apre la finestra «Non sono un robot». Risolve true quando la verifica è completata
     * (il modulo può partire), false se l'utente chiude la finestra.
     */
    verify(): Promise<boolean> {
      if (isVerified()) return Promise.resolve(true);
      if (dialog.open) return Promise.resolve(false);
      return new Promise<boolean>((resolve) => {
        settle = resolve;
        dialog.showModal();
        void prepare();
      });
    },
    /** Dopo un invio la verifica non vale più: al prossimo invio la finestra si riapre. */
    reset() {
      hc.value = '';
      rc.value = '';
      solution = null;
      pending = null;
      verifiedAt = 0;
      box.checked = false;
      setState('idle');
      setError('');
      if (widgetId !== null) {
        try {
          window.grecaptcha?.reset(widgetId);
        } catch {
          /* widget non disponibile */
        }
      }
      void start();
    },
  };
}
