/**
 * Casella «Non sono un robot» (vedi src/lib/human.ts per il controllo lato server).
 * La sfida viene chiesta al primo contatto con il modulo e risolta in background, così
 * quando l'utente spunta la casella la verifica è quasi sempre già pronta.
 */
type Challenge = { salt: string; challenge: string; max: number; signature: string };
type Solution = Challenge & { number: number; receivedAt: number };

const MIN_AGE_MS = 3_200; // un po' più del minimo richiesto dal server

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

export function setupHumanCheck(form: HTMLFormElement) {
  const root = form.querySelector<HTMLElement>('[data-human]');
  const box = root?.querySelector<HTMLInputElement>('[data-human-box]');
  const field = form.elements.namedItem('hc') as HTMLInputElement | null;
  const err = root?.querySelector<HTMLElement>('[data-human-err]');
  const state = root?.querySelector<HTMLElement>('[data-human-state]');
  if (!root || !box || !field) return null;

  let pending: Promise<Solution> | null = null;
  let solution: Solution | null = null;

  const setState = (s: 'idle' | 'busy' | 'ok', text = '') => {
    root.dataset.state = s;
    if (state) state.textContent = text;
  };
  const setError = (msg: string) => {
    if (err) err.textContent = msg;
    box.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };
  const start = () => {
    if (!pending) {
      pending = fetchAndSolve();
      pending.catch(() => (pending = null));
    }
    return pending;
  };

  // Prepara la sfida al primo contatto con il modulo
  form.addEventListener('focusin', () => void start(), { once: true });
  form.addEventListener('pointerdown', () => void start(), { once: true });

  box.addEventListener('change', async () => {
    setError('');
    if (!box.checked) {
      field.value = '';
      solution = null;
      setState('idle');
      return;
    }
    setState('busy', 'Verifica in corso…');
    try {
      solution = await start();
      if (!box.checked) return;
      field.value = JSON.stringify({ salt: solution.salt, challenge: solution.challenge, number: solution.number, signature: solution.signature });
      setState('ok', 'Verificato');
    } catch {
      box.checked = false;
      field.value = '';
      setState('idle');
      setError('Verifica non riuscita: controlla la connessione e spunta di nuovo la casella.');
    }
  });

  return {
    /** true se la casella è spuntata e verificata; altrimenti mostra l'errore. */
    check(focus = true) {
      if (field.value && solution) return true;
      setError(box.checked ? 'Attendi la fine della verifica.' : 'Spunta la casella «Non sono un robot» prima di inviare.');
      if (focus) box.focus();
      return false;
    },
    /** Attende il tempo minimo dalla sfida prima dell'invio (le persone non lo notano). */
    async ready() {
      const wait = (solution?.receivedAt ?? 0) + MIN_AGE_MS - Date.now();
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    },
    /** Dopo un invio la sfida non vale più: serve spuntare di nuovo la casella. */
    reset(msg = '') {
      box.checked = false;
      field.value = '';
      solution = null;
      pending = null;
      setState('idle');
      setError(msg);
      void start();
    },
  };
}
