/* I timer dei passaggi di una ricetta. Restano anche cambiando schermata o riaprendo l'app: di ognuno si tiene l'ora in cui finisce.
   Una web app non può suonare quando è chiusa o in secondo piano: riaprendola si vede subito quale è scaduto e da quanto. */
window.Timer = (() => {
  const CHIAVE = 'mangiam-timer', SUONA = 60000, VECCHIO = 15 * 60000; // suona per un minuto; scaduto da più di un quarto d'ora non interessa più
  let l = [], app = () => { }, orologio = 0, audio = null, ultimo = 0;
  try { l = (JSON.parse(localStorage.getItem(CHIAVE)) || []).filter(t => t.fine > Date.now() - VECCHIO && t.fine < Date.now() + 864e5); } catch { }
  const ricorda = () => { try { localStorage.setItem(CHIAVE, JSON.stringify(l)); } catch { } };

  /* I minuti scritti in un passaggio, al massimo due: di “16-18 minuti” o “5 o 6 minuti” il primo, così si controlla in tempo.
     Non quelli che si contano all'indietro (“negli ultimi 10 minuti”, “due minuti prima”). */
  function minuti(testo) {
    const trovati = [];
    for (const m of testo.matchAll(/(\d+)(?:\s*(?:-|–|o|a)\s*\d+)?\s+minuti|mezz['’]ora|un['’]ora/gi)) {
      if (/ultimi\s*$/i.test(testo.slice(0, m.index)) || /^\s+prima/i.test(testo.slice(m.index + m[0].length))) continue;
      const n = m[1] ? +m[1] : /^m/i.test(m[0]) ? 30 : 60; if (n > 1 && n <= 240 && !trovati.includes(n)) trovati.push(n);
    }
    return trovati.slice(0, 2);
  }
  const resta = t => t.fine - Date.now();
  const scritto = t => { const s = Math.ceil(Math.abs(resta(t)) / 1000), o = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return (o ? o + ':' + String(m).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); };

  // iPhone permette i suoni solo dopo un tocco: l'audio si prepara quando si avvia il timer
  function prepara() { try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume?.(); } catch { } }
  function suona() {
    navigator.vibrate?.([200, 100, 200]);
    if (!audio) return;
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback'; // si sente anche con il telefono in silenzioso
      if (audio.state !== 'running') audio.resume?.();
      [0, .22, .44].forEach((d, k) => { const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + d; o.frequency.value = [880, 880, 1175][k]; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.4, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + .2); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .21); });
    } catch { }
  }
  const zitto = () => { try { if (navigator.audioSession) navigator.audioSession.type = 'auto'; } catch { } };

  function batti() {
    const ora = Date.now(); let cambiato = false;
    for (const t of l) if (!t.scaduto && resta(t) <= 0) { t.scaduto = true; cambiato = true; ricorda(); }
    if (l.some(t => t.scaduto && -resta(t) < SUONA) && ora - ultimo > 1600 && !document.hidden) { ultimo = ora; suona(); }
    if (cambiato) app(); else for (const e of document.querySelectorAll('[data-timer]')) { const t = l.find(t => t.id === e.dataset.timer), s = t && scritto(t); if (s && e.textContent !== s) e.textContent = s; }
  }
  function gira() { clearInterval(orologio); orologio = l.length ? setInterval(batti, 250) : 0; if (!l.some(t => t.scaduto)) zitto(); if (!l.length && audio) { audio.close?.().catch(() => { }); audio = null; } }

  // `dove`: settimana e pasto da cui si cucina, oppure le porzioni scelte, per ritrovare le stesse dosi
  const di = (ric, passo, min) => l.find(t => t.ric === ric && t.passo === passo && t.min === min);
  function avvia(ric, passo, min, nome, dove) { prepara(); l.push({ id: 't' + Date.now().toString(36), ric, passo, min, nome, ...dove, fine: Date.now() + min * 60000 }); ricorda(); gira(); }
  function togli(id) { const t = l.find(t => t.id === id); l = l.filter(x => x !== t); ricorda(); gira(); return t; }
  function rimetti(t) { prepara(); l.push(t); ricorda(); gira(); }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && l.length) { app(); batti(); } });
  return { minuti, di, avvia, togli, rimetti, scritto, get attivi() { return l; }, comincia: f => { app = f; gira(); } };
})();
