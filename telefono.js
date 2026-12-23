/* Quello che riguarda il telefono e non il menù: installazione, aggiornamenti, condivisione, schermo acceso. */
window.Telefono = (() => {
  const iPhone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const installata = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;

  /* Settimana dentro un collegamento: JSON compresso e scritto in base64 dopo #s=.
     Quello che segue # non arriva al server, quindi i dati passano solo nel messaggio. */
  const passa = async (dati, filtro) => new Uint8Array(await new Response(new Blob([dati]).stream().pipeThrough(filtro)).arrayBuffer());
  async function collegamento(stato) {
    const b = await passa(JSON.stringify(stato), new CompressionStream('deflate-raw'));
    let s = ''; for (const x of b) s += String.fromCharCode(x);
    return location.origin + location.pathname + '#s=' + btoa(s).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
  }
  async function leggi(testo) {
    const c = /#s=([\w-]+)/.exec(testo)?.[1]; if (!c) return null;
    try {
      const b = Uint8Array.from(atob(c.replaceAll('-', '+').replaceAll('_', '/')), x => x.charCodeAt(0));
      return JSON.parse(new TextDecoder().decode(await passa(b, new DecompressionStream('deflate-raw'))));
    } catch { return null; }
  }

  const copia = async t => { try { await navigator.clipboard.writeText(t); return 'copiato'; } catch { return 'no'; } };
  async function manda(text) {
    if (navigator.share) try { await navigator.share({ text }); return 'mandato'; } catch (e) { if (e.name === 'AbortError') return 'annullato'; }
    return copia(text);
  }
  const appunti = async () => { try { return await navigator.clipboard.readText(); } catch { return ''; } };

  /* Schermo acceso mentre si legge una ricetta. Il sistema lo toglie quando si esce dall'app: al ritorno si richiede. */
  let voglio = false, blocco = null;
  async function sveglio(si) {
    voglio = si;
    if (!si) { blocco?.release(); blocco = null; return; }
    if (blocco && !blocco.released) return;
    try { const b = await navigator.wakeLock.request('screen'); if (voglio) blocco = b; else b.release(); } catch { }
  }

  /* Copia per l'uso senza rete (sw.js). Una versione nuova si attiva da sola all'apertura; se arriva mentre si usa l'app, si chiede. */
  let registro = null;
  const aggiorna = () => { navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true }); registro?.waiting?.postMessage('attiva'); };
  async function avvia(cePronta) {
    navigator.storage?.persist?.().catch(() => { });
    if (!('serviceWorker' in navigator)) return;
    try { registro = await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }); } catch { return; }
    if (registro.waiting && navigator.serviceWorker.controller) return aggiorna();
    navigator.serviceWorker.ready.then(r => r.active?.postMessage('foto'));
    registro.addEventListener('updatefound', () => {
      const nuovo = registro.installing;
      nuovo?.addEventListener('statechange', () => { if (nuovo.state === 'installed' && navigator.serviceWorker.controller) cePronta(); });
    });
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    if (voglio) sveglio(true);
    registro?.update().catch(() => { });
  });
  // su iPhone, chiusa la tastiera, la pagina può restare spostata in alto
  document.addEventListener('focusout', () => setTimeout(() => { if (!document.activeElement?.matches('input,textarea,select')) scrollTo(0, 0); }, 150));

  return { daInstallare: iPhone && !installata, collegamento, leggi, manda, copia, appunti, sveglio, avvia, aggiorna };
})();
