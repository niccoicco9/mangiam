/* Tiene uguali i telefoni collegati, passando da Firebase Realtime Database: solo fetch ed EventSource, nessuna libreria.
   I dati stanno in case/{codice}. Il codice è casuale (128 bit), nasce sul telefono, viaggia solo nell'invito e non è nel
   codice pubblico: chi non lo ha non può né leggere né scrivere, e le regole (regole-database.json) non lasciano elencare le case.

   Lo stato diventa un elenco di voci { percorso: testo JSON }, così due persone che toccano cose diverse non si cancellano
   a vicenda. Le modifiche da mandare non stanno in una coda: sono la differenza tra il telefono e l'ultima copia nota del
   server, quindi valgono anche dopo ore senza rete o a app chiusa. Il menù di una settimana è una voce sola: se è cambiato da
   entrambe le parti resta quello già arrivato al server.

   Una versione di prima ignora le voci che non conosce e non le cancella: quello che si aggiunge allo stato va quindi in voci
   nuove, mai dentro quelle esistenti. La P in fondo (presiP, casaP, restiP) vuol dire “della settimana prossima”. */
window.Insieme = (() => {
  const L = window.Logica, DB = window.DATABASE ?? 'https://mangiam-4b312-default-rtdb.europe-west1.firebasedatabase.app', CHIAVE = 'mangiam-insieme', CODICE = /#casa=([\w-]{22})(?![\w-])/;
  const CAMPI = ['nome', 'dieta', 'no', 'odia', 'app', 'pref', 'col', 'frutta'], SEMPLICI = ['negozio', 'budget', 'stili'], DOPO = { presiP: 'presi', casaP: 'casa', restiP: 'resti' }, testo = JSON.stringify;

  /* ---------- Stato <-> voci ---------- */
  function voci(S) {
    const v = { settimana: testo({ inizio: S.inizio, slot: S.slot, pranzi: S.pranzi, avanzi: S.avanzi, contorni: S.contorni }) };
    for (const k of SEMPLICI) v[k] = testo(S[k]);
    S.persone.forEach((p, k) => { for (const c of CAMPI) if (p[c] !== undefined) v[`persone/p${k}/${c}`] = testo(p[c]); });
    for (const id in S.presi) if (S.presi[id]) v['presi/' + id] = testo(S.presi[id]);
    for (const id in S.casa) if (S.casa[id]) v['casa/' + id] = 'true';
    for (const n of ['dispensa', 'storico']) for (const k in S[n]) v[`${n}/${k}`] = testo(S[n][k]);
    const p = S.prossima;
    if (p) {
      v.prossima = testo({ inizio: p.inizio, slot: p.slot });
      for (const n in DOPO) for (const id in p[DOPO[n]]) { const x = p[DOPO[n]][id]; if (x || n === 'restiP') v[`${n}/${id}`] = testo(x); }
    }
    for (const { id, t, ok } of S.extra) v['extra/' + id] = testo({ t, ok: !!ok });
    for (const n in S.prezzi) for (const id in S.prezzi[n]) v[`prezzi/${n}/${id}`] = testo(S.prezzi[n][id]);
    for (const id in S.ricette) v['ricette/' + id] = testo(S.ricette[id]);
    return v;
  }
  // null se i dati non sono leggibili, per esempio scritti da una versione più nuova dell'app
  function stato(v) {
    try {
      const S = { ...L.nuovo(), pronto: true, ...JSON.parse(v.settimana) };
      if (v.prossima) S.prossima = { ...JSON.parse(v.prossima), presi: {}, casa: {}, resti: {} };
      for (const p of Object.keys(v).sort()) {
        const [a, b, c] = p.split('/'), x = p === 'settimana' || p === 'prossima' ? null : JSON.parse(v[p]);
        if (SEMPLICI.includes(a)) S[a] = x;
        else if (a === 'persone' && CAMPI.includes(c)) S.persone[b.slice(1)][c] = x;
        else if (['presi', 'casa', 'dispensa', 'storico'].includes(a)) S[a][b] = x;
        else if (a in DOPO) { if (S.prossima) S.prossima[DOPO[a]][b] = x; }
        else if (a === 'extra') S.extra.push({ ...x, id: b });
        else if (a === 'prezzi') (S.prezzi[b] ||= {})[c] = x;
        else if (a === 'ricette') S.ricette[b] = x;
      }
      return L.ripulito(S);
    } catch { return null; }
  }
  const foglie = (x, p = '', v = {}) => { if (typeof x === 'string') v[p] = x; else for (const k in x || {}) foglie(x[k], p ? p + '/' + k : k, v); return v; };
  const differenza = (da, a) => { const d = {}; for (const k in a) if (a[k] !== da[k]) d[k] = a[k]; for (const k in da) if (!(k in a)) d[k] = null; return d; };
  const con = (v, d) => { const n = { ...v }; for (const k in d) if (d[k] == null) delete n[k]; else n[k] = d[k]; return n; };

  /* ---------- Collegamento ---------- */
  let codice = null, server = {}, volo = null, eco = null; // server: ultima copia nota; volo: modifiche partite e non ancora confermate
  let app = null, come = 'fuori', flusso = null, pronto = false, sentito = 0, attesa = 0, orologio = 0, partenza = 0;
  try { const x = JSON.parse(localStorage.getItem(CHIAVE)); if (x?.codice) { codice = x.codice; server = x.server || {}; } } catch { }
  const ricorda = () => { try { codice ? localStorage.setItem(CHIAVE, testo({ codice, server })) : localStorage.removeItem(CHIAVE); } catch { } };
  const via = c => `${DB}/case/${c}.json`;
  // un POST che vale come PATCH: così il browser non manda una richiesta di permesso prima di ogni modifica
  // keepalive la fa arrivare anche se si esce subito dall'app, ma il browser rifiuta quelle oltre 64 KB: chi ha scritto molte ricette le supera collegando i telefoni
  const scrivi = (c, d) => { const body = testo(d), breve = new Blob([body]).size < 60000; return fetch(via(c) + '?x-http-method-override=PATCH&print=silent', { method: 'POST', body, keepalive: breve, signal: AbortSignal.timeout(breve ? 15000 : 60000) }); };
  const dire = s => { if (s !== come) { come = s; app?.segnala(s); } };
  // quello che il server ha, o avrà appena arriva il volo, letto con le regole di questa versione dell'app
  const previsto = () => { const s = stato(con(server, volo)); return s && voci(s); };

  /* Cambia la copia del server e porta le novità nell'app, tenendo sopra le modifiche fatte qui e non ancora partite. */
  function aggiorna(cambia) {
    // se qui è già cominciata la settimana preparata, si confronta come se fosse cominciata anche là: restano solo le modifiche vere
    const pari = v => { const s = v && stato(v); return s && L.avanza(s, app.leggi().inizio) ? voci(s) : v; };
    const prima = pari(previsto()) || {}, mie = differenza(prima, voci(app.leggi()));
    cambia(); ricorda();
    const dopo = pari(previsto());
    if (!dopo) { if (Object.keys(server).length) { pronto = false; dire('vecchia'); } return; } // casa vuota: si rimanda tutto
    const nuove = differenza(prima, dopo); let perso = false;
    for (const [menu, spunte] of [['settimana', 'presi/'], ['prossima', 'presiP/']]) if (menu in mie && menu in nuove && (mie[menu] ?? null) !== (dopo[menu] ?? null)) {
      perso = true; delete mie[menu];
      for (const k in mie) if (k.startsWith(spunte) && mie[k] == null) delete mie[k]; // azzerate insieme al menù che non vale più
    }
    if (!Object.keys(nuove).length) return;
    const s = stato(con(dopo, mie)); if (s) app.cambia(s, nuove, perso);
  }

  async function invia() {
    clearTimeout(partenza); partenza = 0;
    if (!codice || !pronto || volo) return;
    const d = differenza(previsto() || {}, voci(app.leggi())); if (!Object.keys(d).length) return;
    const c = codice; volo = d; eco = new Set(); let esito = 0;
    try { esito = (await scrivi(c, d)).status; } catch { }
    if (c !== codice) return;
    const bene = esito >= 200 && esito < 300;
    // se l'eco è già tornata dal flusso, la copia del server è giusta (può contenere anche una modifica successiva dell'altro)
    if (bene) aggiorna(() => { const v = Object.fromEntries(Object.entries(volo).filter(([k]) => !eco.has(k))); server = con(server, v); volo = null; });
    else { volo = null; dire('fuori'); }
    if (bene) invia(); else riprova();
  }
  const salvato = () => { if (codice && pronto && !partenza) partenza = setTimeout(invia, 120); };

  function chiudi() { flusso?.close(); flusso = null; pronto = false; clearTimeout(attesa); }
  let pausa = 2000;
  const riprova = () => { chiudi(); if (codice && !document.hidden) { attesa = setTimeout(apri, pausa); pausa = Math.min(pausa * 2, 60000); } };
  function apri() {
    chiudi(); if (!codice || document.hidden) return;
    const f = flusso = new EventSource(via(codice)); sentito = Date.now();
    const arrivo = parti => e => {
      if (f !== flusso) return; sentito = Date.now();
      const { path, data } = JSON.parse(e.data), base = path.replace(/^\//, ''), pezzi = parti ? Object.entries(data).map(([k, x]) => [base ? base + '/' + k : k, x]) : [[base, data]];
      aggiorna(() => {
        for (const [p, x] of pezzi) {
          for (const k in server) if (!p || k === p || k.startsWith(p + '/')) delete server[k];
          const v = foglie(x, p); Object.assign(server, v);
          for (const k in volo) if (p && (k === p || k.startsWith(p + '/')) && (v[k] ?? null) === volo[k]) eco.add(k);
        }
      });
      if (come === 'vecchia' && !previsto() && Object.keys(server).length) return;
      pronto = true; pausa = 2000; dire('diretta'); invia();
    };
    f.addEventListener('put', arrivo(false)); f.addEventListener('patch', arrivo(true));
    f.addEventListener('keep-alive', () => { sentito = Date.now(); });
    for (const t of ['cancel', 'auth_revoked', 'error']) f.addEventListener(t, () => { if (f === flusso) { dire('fuori'); riprova(); } });
  }

  function avvia(a) {
    app = a; if (!DB) return;
    apri();
    // l'iPhone chiude la connessione senza avvisare quando si esce dall'app: al ritorno si riapre
    document.addEventListener('visibilitychange', () => { if (document.hidden) { invia(); chiudi(); } else { pausa = 2000; apri(); } });
    addEventListener('online', () => { pausa = 2000; apri(); }); addEventListener('offline', () => { if (codice) { dire('fuori'); chiudi(); } });
    orologio = setInterval(() => { if (flusso && Date.now() - sentito > 50000) apri(); }, 15000); // il server si fa sentire ogni 30 secondi
  }

  /* ---------- Foto delle vostre ricette ---------- */
  // stanno fuori dalla casa: il flusso la rimanda intera a ogni apertura. Ogni foto ha un nome suo e non cambia mai
  const viaFoto = n => `${DB}/foto/${codice}/${n}.json`, limite = () => AbortSignal.timeout(30000);
  const foto = {
    manda: async (n, t) => { try { return (await fetch(viaFoto(n) + '?x-http-method-override=PUT&print=silent', { method: 'POST', body: testo(t), signal: limite() })).ok; } catch { return false; } },
    prendi: async n => { try { const r = await fetch(viaFoto(n), { signal: limite() }), t = r.ok && await r.json(); return typeof t === 'string' ? t : null; } catch { return null; } },
    togli: async n => { try { return (await fetch(viaFoto(n) + '?x-http-method-override=DELETE', { method: 'POST', signal: limite() })).ok; } catch { return false; } }
  };

  /* ---------- Invito ---------- */
  const entra = (c, v) => { chiudi(); codice = c; server = v; volo = null; come = 'fuori'; ricorda(); pausa = 2000; apri(); };
  async function crea() {
    const c = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16)))).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', ''), v = voci(app.leggi());
    try { if (!(await scrivi(c, v)).ok) return false; } catch { return false; }
    entra(c, v); return true;
  }
  // { s, entra } se la casa esiste, 'vuota' se non c'è più, 'rete' se non si riesce a leggere
  async function invito(c) {
    let x; try { const r = await fetch(via(c), { signal: AbortSignal.timeout(15000) }); if (!r.ok) return 'rete'; x = foglie(await r.json()); } catch { return 'rete'; }
    const s = stato(x); return s ? { s, entra: () => entra(c, x) } : 'vuota';
  }
  return {
    possibile: !!DB, foto, avvia, salvato, crea, invito, voci, stato, con, scollega: () => { chiudi(); codice = null; server = {}; volo = null; ricorda(); },
    codiceIn: t => CODICE.exec(t)?.[1], get codice() { return codice; }, get come() { return come; }, link: () => location.origin + location.pathname + '#casa=' + codice
  };
})();
