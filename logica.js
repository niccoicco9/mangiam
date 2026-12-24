/* Regole dell'app, senza interfaccia: compatibilità, prezzi, spesa, generazione del menù. */
window.Logica = (() => {
  const D = window.DATI, ING = D.ingredienti;
  const RIC = Object.fromEntries(D.ricette.map(r => [r.id, r]));
  const RANGO = { v: 0, l: 1, c: 2, f: 3, m: 4 };
  const LIMITE = { vegano: 0, vegetariano: 1, pescetariano: 3, tutto: 4 };
  const STILI = { veloci: 'Veloci', proteici: 'Proteici', leggeri: 'Leggeri', classici: 'Classici italiani', economici: 'Economici', asporto: "Voglia d'asporto" };

  // valori derivati dagli ingredienti, mai scritti a mano
  function completa(r) {
    const n = { kcal: 0, p: 0, c: 0, f: 0 }, all = new Set();
    let eur = 0, rango = 0, gruppo = 'Vegetariani';
    for (const [id, g] of Object.entries(r.ing)) {
      const x = ING[id];
      for (const k in n) n[k] += x[k] * g / 100;
      x.all.forEach(a => all.add(a));
      rango = Math.max(rango, RANGO[x.tipo]);
      if (!x.base) eur += x.eur * g / (x.ed || 1) / (x.conf || 1000);
      if (x.tipo === 'm') gruppo = 'Carne'; else if (x.tipo === 'f' && gruppo !== 'Carne') gruppo = 'Pesce';
    }
    Object.assign(r, { n, all: [...all], eur, rango, gruppo });
    const parziale = r.parziale = Object.keys(r.ing).some(i => ING[i].mio); // calorie o prezzo non si conoscono per intero
    r.stili = [...r.stile, r.min <= 25 && 'veloci', n.p >= 30 && 'proteici', !parziale && n.kcal <= 530 && 'leggeri', !parziale && eur <= 1.35 && 'economici'].filter(Boolean);
    return r;
  }
  D.ricette.forEach(completa);
  // i contorni sono fatti come le ricette e si aprono come loro, ma non sono tra i piatti che il menù può scegliere
  const CON = Object.fromEntries(D.contorni.map(r => [r.id, RIC[r.id] = Object.assign(completa(r), { contorno: true })]));
  const BERE = Object.fromEntries(D.colazione.bere.map(x => [x.id, completa({ stile: [], min: 0, ...x })])), CIBO = Object.fromEntries(D.colazione.cibo.map(x => [x.id, completa({ stile: [], min: 0, ...x })]));

  /* Pasta e salsa di soia senza glutine costano di più: si usano solo se in casa serve a qualcuno, e allora anche nei piatti che
     altrimenti avrebbero quelle normali, quando basta questo a togliere il glutine. */
  const NORMALE = { pennesg: 'penne', tamari: 'salsasoia' }, SENZA = { penne: 'pennesg', salsasoia: 'tamari' };
  const conGlutine = i => ING[i].all.includes('glutine');
  let celiaci = null;
  function varianti(persone) {
    const ora = persone.some(p => p.no.includes('glutine')); if (ora === celiaci) return;
    celiaci = ora;
    for (const r of D.ricette) {
      if (r.mia) continue;
      const o = r.base || { nome: r.nome, ing: r.ing, passi: r.passi }, cambi = ora ? SENZA : NORMALE, nuovi = Object.keys(o.ing).map(i => cambi[i] || i);
      const si = nuovi.some(i => !(i in o.ing)) && (!ora || !nuovi.some(conGlutine));
      if (!si && !r.base) continue;
      r.base = o; r.ing = si ? Object.fromEntries(Object.entries(o.ing).map(([i, g]) => [cambi[i] || i, g])) : o.ing;
      r.nome = !si ? o.nome : ora ? o.nome.replace(/^Penne(?! senza glutine)/, 'Penne senza glutine') : o.nome.replace(' senza glutine', '');
      r.passi = !si ? o.passi : o.passi.map(p => ora ? p.replace(/salsa di soia/g, 'salsa tamari') : p.replace(/tamari/g, 'salsa di soia'));
      completa(r);
    }
  }

  /* ---------- Ricette scritte da voi ----------
     Nello stato: ricette[id] = { nome, min, per (persone delle dosi scritte), tipo, box, ing: { ingrediente: grammi a persona }, passi, foto?,
     altri?: { id: ingrediente che Mangiam non conosce } }. Arrivano anche dall'altro telefono, quindi si controllano sempre. */
  const TIPI = ['corta', 'riso', 'zuppa', 'fetta', 'insalata', 'tondo'];
  const pulito = t => t.replace(/[<>"]/g, c => ({ '<': '‹', '>': '›', '"': '”' })[c]).trim(); // finiscono nell'HTML
  const scritto = (t, n) => typeof t === 'string' && pulito(t).length > 0 && t.length <= n;
  const tra2 = (n, a, b) => typeof n === 'number' && n >= a && n <= b;
  const oggetto = x => x && typeof x === 'object' && !Array.isArray(x);
  function ingredienteValido(id, x) {
    if (!/^i[a-z0-9]{5,30}$/.test(id) || !oggetto(x) || !scritto(x.nome, 40) || !(x.tipo in RANGO) || !Array.isArray(x.all) || !D.reparti[x.rep]) return null;
    const y = { nome: pulito(x.nome), tipo: x.tipo, all: x.all.filter(a => a in D.allergeni), rep: x.rep };
    if (tra2(x.eur, .01, 1000)) { y.eur = x.eur; y.conf = tra2(x.conf, 1, 20000) ? x.conf : null; y.data = /^\d{4}-\d\d-\d\d$/.test(x.data) ? x.data : oggi(); }
    return y;
  }
  function valida(x) {
    if (!oggetto(x) || !scritto(x.nome, 60) || !tra2(x.min, 1, 999) || !tra2(x.per, 1, 12) || !TIPI.includes(x.tipo) || !oggetto(x.ing) || !Array.isArray(x.passi)) return null;
    const r = { nome: pulito(x.nome), min: Math.round(x.min), per: Math.round(x.per), tipo: x.tipo, box: !!x.box, ing: {}, passi: x.passi.filter(t => scritto(t, 2000)).slice(0, 60).map(pulito) }, altri = {};
    for (const [i, g] of Object.entries(x.ing).slice(0, 40)) {
      if (!tra2(g, 0.01, 5000)) return null;
      if (Object.hasOwn(ING, i) && !ING[i].mio) r.ing[i] = g;
      else { const y = ingredienteValido(i, oggetto(x.altri) && x.altri[i]); if (y) { r.ing[i] = g; altri[i] = y; } }
    }
    if (!Object.keys(r.ing).length) return null;
    if (Object.keys(altri).length) r.altri = altri;
    if (/^f[a-z0-9]{5,30}$/.test(x.foto)) r.foto = x.foto;
    return JSON.stringify(r).length < 7800 ? r : null;
  }
  const valide = x => Object.fromEntries(Object.entries(oggetto(x) ? x : {}).filter(([id]) => /^m[a-z0-9]{5,30}$/.test(id)).map(([id, r]) => [id, valida(r)]).filter(e => e[1]));
  const COLORI = ['#5c8a3e', '#a8553a', '#ef8a63', '#fff1cf', '#ecd2a0', '#d9643a', '#8fbf6a', '#c99a6a'];
  const TINTE = { pomodori: '#e0452e', pomodorini: '#e0452e', passata: '#d2492e', pelati: '#d2492e', carote: '#ef7f2d', zucca: '#ef8b2c', patate: '#f0cf6a', uova: '#f8c63a', cipolla: '#e6c9a0', peperoni: '#e33d2b', melanzane: '#4a2b45', radicchio: '#7c1f3d', olive: '#3b2f3f', funghi: '#b98a62', ceci: '#f3dca0', cannellini: '#f6ebcb', borlotti: '#8c3f35', lenticchie: '#5f3a22', limone: '#f7e04b', arancia: '#f59a23', mais: '#f2c02c' };
  // il piatto illustrato, per chi non mette una foto
  const disegno = (tipo, ids) => [tipo, { corta: '#efd59a', riso: '#fbf0d6', zuppa: '#d99a4e', fetta: '#dba56b', insalata: '#dfe9bd', tondo: '#eccb86' }[tipo], (l => l.length ? l : ['#5c8a3e', '#e0452e', '#fff1cf'])(ids.filter(i => ING[i] && !ING[i].base).slice(0, 5).map(i => TINTE[i] || COLORI[ING[i].rep] || COLORI[7]))];
  const piatto = r => ({ nome: r.nome, min: r.min, stile: [], box: r.box ? 1 : 0, img: disegno(r.tipo, Object.keys(r.ing)), ing: r.ing, passi: r.passi, foto: r.foto, mia: true });
  const aggiungiIngredienti = altri => { for (const [i, x] of Object.entries(altri || {})) { const y = ingredienteValido(i, x); if (y) ING[i] = { kcal: 0, p: 0, c: 0, f: 0, conf: null, ...y, mio: true, come: y, nutr: { fonte: 'manca' }, prezzo: { fonte: y.eur ? 'vostro' : 'manca', data: y.data } }; } };
  // mette le vostre ricette tra le altre, al posto di quelle di prima
  let nostre = {};
  function registra(ricette = {}) {
    if (ricette === nostre) return;
    for (const id in nostre) delete RIC[id];
    for (let k = D.ricette.length; k--;) if (D.ricette[k].mia) D.ricette.splice(k, 1);
    nostre = ricette;
    for (const [id, r] of Object.entries(ricette)) { aggiungiIngredienti(r.altri); D.ricette.push(RIC[id] = completa({ id, ...piatto(r) })); }
  }

  const data = (s, d = 0) => { const [y, m, g] = s.split('-').map(Number); return new Date(y, m - 1, g + d); };
  const iso = d => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
  const oggi = () => iso(new Date());
  const giorni = (da, a) => Math.round((data(a) - data(da)) / 864e5); // da una data all'altra
  const sigla = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7); // in ordine di tempo

  /* Che cosa si conserva da una settimana all'altra: per quanti giorni dopo la spesa può ancora entrare in un menù e, se una
     volta aperto va finito subito, quanto pesa la confezione che deve restare chiusa. Stime prudenti. Chi manca qui si considera finito. */
  const DURA = {
    spaghetti: [180], penne: [180], orecchiette: [180], pennesg: [180], riso: [180], basmati: [180], farro: [180], couscous: [180], quinoa: [180], polenta: [180], farinaceci: [120], lenticchie: [180],
    ceci: [365, 240], borlotti: [365, 240], cannellini: [365, 240], passata: [365, 700], pelati: [365, 400], tonno: [365, 56], cocco: [365, 400], pesto: [120, 190], acciughe: [30], olive: [10],
    salsasoia: [120], tamari: [120], noci: [60], mandorle: [60], piselli: [90], spinaci: [90], merluzzo: [90], gamberi: [90],
    uova: [14], parmigiano: [21], pecorino: [21], patate: [14], cipolla: [14], carote: [10], limone: [10],
    gnocchi: [14, 500], piadina: [14, 360], scamorza: [14, 250], feta: [14, 200], guanciale: [14, 150], tofu: [14, 250], ravioli: [14, 250], bresaola: [14, 60], salmoneaff: [14, 100],
    spaghettiriso: [180], mais: [365, 140],
    caffe: [120], te: [365], biscotti: [45], fette: [60], fettesg: [60], fiocchimais: [60], avena: [120], muesli: [60], marmellata: [30], cremanocciole: [90], brioche: [20, 300], bevsoia: [90, 1000], kiwi: [10],
    tagliatelle: [180], farina: [120], pangrattato: [90], pinoli: [60], pistacchi: [60], miele: [365], mele: [14], provolone: [14, 200], fontina: [14, 250], pancetta: [14, 150], speck: [14, 100], cotto: [14, 100], wurstel: [14, 250]
  };

  /* Una settimana è { inizio, slot, presi, casa }. Quella in corso sta direttamente nello stato, quella preparata in anticipo in `prossima`
     (con in più `resti`: le correzioni a quello che ci si aspetta di trovare in dispensa quando comincia).
     presi: { ingrediente: grammi comprati }, oppure true se spuntato con una versione di prima. casa: ce l'abbiamo già, senza dire quanto. Un pasto può avere `osp`, quanti ospiti ci sono, e `con`, il contorno ('' se non lo volete).
     Colazione e frutta di un giorno stanno nel suo pranzo: `col` = che cosa mangia ciascuno (0 se fuori o niente, 'niente' se beve e basta), `fr` = la frutta.
     Se mancano, quel giorno non si contano: è così nelle settimane fatte prima che ci fossero. Le abitudini sono in ogni persona: `col` = { b: che cosa beve,
     m: [che cosa mangia, a turno] } e `frutta`, quanti frutti al giorno. Se mancano, non è ancora stato chiesto.
     dispensa: { ingrediente: { g, data } }, quello che c'era all'inizio della settimana in corso e la data della spesa da cui viene.
     storico: { inizio di una settimana passata: [ricette mangiate] }. */
  const nuovo = () => ({
    v: 1, pronto: false,
    persone: [
      { nome: 'Persona 1', dieta: 'tutto', no: [], odia: [], app: 1, pref: [] },
      { nome: 'Persona 2', dieta: 'tutto', no: [], odia: [], app: 1, pref: [] }],
    negozio: 'conad', budget: 70, pranzi: true, avanzi: true, contorni: true, stili: ['classici', 'veloci'],
    inizio: oggi(), slot: [], casa: {}, presi: {}, extra: [], prossima: null, dispensa: {}, storico: {},
    prezzi: {}, // corretti a mano: { negozio: { ingrediente: { eur, conf, data } } }
    ricette: {} // scritte da voi, vedi valida()
  });

  // uno stato salvato o ricevuto da un altro telefono, reso compatibile con le ricette di oggi; null se non è leggibile
  function ripulito(x) {
    const prima = nostre;
    try {
      if (x?.v !== 1) return null;
      const S = { ...nuovo(), ...structuredClone(x) };
      registra(S.ricette = valide(S.ricette)); // solo per i controlli qui sotto: potrebbe non diventare lo stato in uso
      const persona = p => typeof p.nome === 'string' && p.dieta in LIMITE && p.app > 0 && [p.no, p.odia, p.pref].every(Array.isArray);
      const posto = (s, i, slot) => s.d === i >> 1 && s.m === (i % 2 ? 'cena' : 'pranzo') && Array.isArray(s.chi) && s.chi.length === 2 && (s.da == null || (slot[s.da] && slot[s.da].da == null)), GIORNO = /^\d{4}-\d\d-\d\d$/;
      if (S.persone.length !== 2 || !S.persone.every(persona) || ![0, 14].includes(S.slot.length) || !S.slot.every(posto) || (S.pronto && !S.slot.length)
        || !GIORNO.test(S.inizio) || !(S.budget > 0) || !D.negozi.some(n => n.id === S.negozio) || !Array.isArray(S.stili) || !S.extra.every(e => typeof e.t === 'string')) return null;
      S.extra.forEach(e => { e.id ||= sigla(); }); // le liste salvate prima della condivisione non l'avevano
      // le parti aggiunte dopo: se non tornano si scartano da sole, senza perdere il resto
      const p = S.prossima; S.prossima = p && GIORNO.test(p.inizio) && p.slot?.length === 14 && p.slot.every(posto) ? { inizio: p.inizio, slot: p.slot, presi: p.presi || {}, casa: p.casa || {}, resti: p.resti || {} } : null;
      for (const w of [S, S.prossima]) if (w) {
        w.slot.forEach(pulisci);
        w.slot.forEach(s => { if (s.r && (!RIC[s.r] || CON[s.r])) { s.r = null; s.fisso = false; } if (!(Number.isInteger(s.osp) && s.osp > 0 && s.osp <= OSPITI)) delete s.osp; });
        for (const id in w.presi) if (!(id in ING) || !(w.presi[id] === true || w.presi[id] > 0)) delete w.presi[id];
      }
      if (S.prossima) for (const id in S.prossima.resti) if (!(id in DURA) || !(S.prossima.resti[id] >= 0)) delete S.prossima.resti[id];
      for (const id in S.dispensa) if (!(id in DURA) || !(S.dispensa[id]?.g > 0) || !GIORNO.test(S.dispensa[id].data)) delete S.dispensa[id];
      for (const k in S.storico) if (!GIORNO.test(k) || !Array.isArray(S.storico[k])) delete S.storico[k];
      S.persone.forEach(p => { p.no = p.no.filter(a => a in D.allergeni); p.odia = p.odia.filter(i => i in ING); p.pref = p.pref.filter(r => r in RIC && !CON[r]);
        if (p.col !== undefined) { if (oggetto(p.col) && Array.isArray(p.col.m)) p.col = { b: Object.hasOwn(BERE, p.col.b) ? p.col.b : '', m: p.col.m.filter(x => Object.hasOwn(CIBO, x)) }; else delete p.col; }
        if (p.frutta !== undefined && ![0, 1, 2, 3].includes(p.frutta)) delete p.frutta; });
      S.contorni = S.contorni !== false;
      for (const n in S.prezzi) for (const i in S.prezzi[n]) if (!(i in ING) || !(S.prezzi[n][i].eur > 0)) delete S.prezzi[n][i];
      return S;
    } catch { return null; } finally { registra(prima); }
  }

  // contorno, colazione e frutta scritti in un pasto: quello che non torna si toglie
  function pulisci(s) {
    if ('con' in s && s.con !== '' && !Object.hasOwn(CON, s.con)) delete s.con;
    if ('col' in s && !(s.m === 'pranzo' && Array.isArray(s.col) && s.col.length === 2 && s.col.every(x => x === 0 || x === 'niente' || Object.hasOwn(CIBO, x)))) delete s.col;
    if ('fr' in s && !(s.m === 'pranzo' && Array.isArray(s.fr) && s.fr.length <= 3 && s.fr.every(x => Object.hasOwn(D.frutta, x)))) delete s.fr;
  }

  /* ---------- Prezzi ----------
     Tutti i prezzi passano da prezzo(). Per un supermercato vale, in ordine: quello scritto da voi, quello degli scontrini (`listini`; se è di un
     mese successivo vale più di quello scritto a mano), quello visto da Claude in quel supermercato (`rilevati`, o il listino di Conad), la stima.
     `eur` è a confezione, oppure al chilo se manca `conf`. `circa`: non è un prezzo visto lì; `da` e `a` dicono tra quanto e quanto può stare. */
  const negozio = S => D.negozi.find(n => n.id === S.negozio);
  const alKg = p => p.eur / (p.conf || 1000) * 1000;
  const VECCHIO = 270; // giorni dopo i quali un prezzo visto non vale più da solo, ma aiuta ancora a stimare
  function noto(S, n, id) {
    const x = ING[id], mio = S.prezzi[n]?.[id], sc = x.listini?.[n], ril = x.rilevati?.[n];
    const taglia = y => y.conf > 0 && y.conf !== x.conf ? { conf: y.conf, formato: y.formato } : { conf: x.conf, formato: x.formato };
    if (mio && !(sc && sc.data > mio.data)) return { ...taglia(mio), eur: mio.eur, origine: 'vostro', data: mio.data };
    if (sc) return { ...taglia(sc), eur: sc.eur, origine: 'scontrino', data: sc.data };
    if (ril) return { conf: ril.conf, formato: ril.formato || (ril.conf === x.conf ? x.formato : undefined), eur: ril.eur, origine: 'rilevato', data: ril.data, indizio: ril.indizio || giorni(ril.data + '-01', oggi()) > VECCHIO };
    if (n === 'conad' && !x.mio && x.prezzo.fonte !== 'stima') return { ...taglia({}), eur: x.eur, origine: 'letto', data: x.prezzo.data, prodotto: x.prezzo.prodotto, url: x.prezzo.url, indizio: giorni(x.prezzo.data, oggi()) > VECCHIO };
    return null;
  }

  /* La stima: ogni prezzo conosciuto dello stesso prodotto è un indizio. Si porta al livello del supermercato cercato (`indice`) e se ne fa la media,
     pesando di più quelli più vicini: gli altri discount per un discount, gli altri supermercati per un supermercato. SCARTO è quanto si sbaglia di
     solito con ciascun tipo di indizio (in logaritmi, 0,1 = circa il 10%), misurato con prove/errore.js. Poi si corregge con quello che avete insegnato voi. */
  const SCARTO = { qui: .3, simile: .15, diverso: .3, ipotesi: .5 }, INDIZIO = .25;
  function indizi(S, n, id) {
    const x = ING[id], q = D.negozi.find(k => k.id === n), l = [];
    for (const k of D.negozi) {
      const p = noto(S, k.id, id); if (!p || (k === q && !p.indizio)) continue;
      const s = k === q ? SCARTO.qui : Math.hypot(!!k.discount === !!q.discount ? SCARTO.simile : SCARTO.diverso, p.indizio ? INDIZIO : 0);
      l.push({ p, s, simile: !!k.discount === !!q.discount, v: Math.log(alKg(p) * q.indice / k.indice) });
    }
    if (x.prezzo.fonte === 'stima') l.push({ p: x, s: SCARTO.ipotesi, v: Math.log(alKg(x) * q.indice) });
    return l;
  }
  function media(l) { let t = 0, w = 0; for (const { v, s } of l) { t += v / s ** 2; w += 1 / s ** 2; } return { v: t / w, s: Math.max(l.some(i => i.simile) ? .15 : .26, Math.sqrt(1 / w)) }; } // due discount d'accordo non dicono di più su un supermercato
  // di quanto i prezzi scritti da voi e quelli degli scontrini si discostano dalle stime, in quel supermercato; con pochi si corregge poco
  let imparato = {}, perCosa = '';
  function spinta(S, n) {
    const ora = JSON.stringify(S.prezzi); if (ora !== perCosa) { perCosa = ora; imparato = {}; }
    if (n in imparato) return imparato[n];
    const l = [];
    for (const id in ING) {
      if (ING[id].base || ING[id].mio || !(S.prezzi[n]?.[id] || ING[id].listini?.[n])) continue;
      const altri = indizi(S, n, id); if (altri.length) l.push(Math.max(-.4, Math.min(.4, Math.log(alKg(noto(S, n, id))) - media(altri).v)));
    }
    return imparato[n] = l.reduce((a, b) => a + b, 0) / (l.length + 8);
  }
  function stima(S, id) {
    const x = ING[id], l = indizi(S, S.negozio, id); if (!l.length) return null;
    const { v, s } = media(l), kg = Math.exp(v + spinta(S, S.negozio)), meglio = l.filter(i => i.simile).sort((a, b) => a.s - b.s)[0]?.p || x;
    const eur = k => Math.max(.01, Math.round(kg * k * (meglio.conf || 1000) / 10) / 100);
    return { conf: meglio.conf, formato: meglio.formato, eur: eur(1), da: eur(Math.exp(-1.28 * s)), a: eur(Math.exp(1.28 * s)), scarto: s, visti: l.filter(i => i.p !== x).length, origine: 'stima', circa: true };
  }
  function prezzo(S, id) {
    const x = ING[id], p = noto(S, S.negozio, id);
    if (p && !p.indizio) return p;
    if (x.mio) return { conf: x.conf, formato: x.formato, eur: x.eur || 0, origine: x.prezzo.fonte, data: x.prezzo.data };
    return stima(S, id);
  }
  // i supermercati da mettere a confronto: quello scelto, quelli di cui si conoscono i prezzi, più Coop ed Esselunga
  const paragoni = S => D.negozi.filter(n => n.id === S.negozio || ['conad', 'penny', 'eurospin', 'coop', 'esselunga'].includes(n.id));
  /* Quanto costa altrove quello che serve questa settimana, a parità di grammi: così una confezione più grande non fa sembrare caro un negozio.
     `visti`: su quanti prodotti il prezzo è stato visto lì. */
  function confronto(S) {
    const q = Object.entries(servono(S)).filter(([id]) => !ING[id].base && !S.casa[id]);
    return paragoni(S).map(n => {
      const T = { ...S, negozio: n.id }, l = q.map(([id, { g }]) => { const p = prezzo(T, id); return { eur: g / 1000 * alKg(p), visto: !p.circa }; });
      return { ...n, eur: l.reduce((t, x) => t + x.eur, 0), visti: l.filter(x => x.visto).length, su: l.length };
    }).sort((a, b) => a.eur - b.eur);
  }
  // costo di una porzione normale, senza contare gli avanzi di confezione
  const costo = (S, r) => Object.entries(r.ing).reduce((t, [id, g]) => { const x = ING[id]; if (x.base) return t; const p = prezzo(S, id); return t + p.eur * g / (x.ed || 1) / (p.conf || 1000); }, 0);

  // motivo per cui una persona non può (o non vuole) mangiare una ricetta; null se va bene
  function motivo(r, p) {
    if (r.rango > LIMITE[p.dieta]) return 'dieta ' + { vegano: 'vegana', vegetariano: 'vegetariana', pescetariano: 'pescetariana' }[p.dieta];
    const a = p.no.find(x => r.all.includes(x)); if (a) return D.allergeni[a].toLowerCase();
    const o = p.odia.find(x => x in r.ing); if (o) return 'non vuole ' + ING[o].nome.toLowerCase();
    return null;
  }
  // vero se in quel mese (1-12) il piatto è di stagione: per le verdure che contiene e per com'è, freddo o da inverno
  const tra = ([da, a], m) => da <= a ? m >= da && m <= a : m >= da || m <= a;
  const STAGIONI = { estate: [5, 9], inverno: [10, 4] };
  const stagione = (r, m) => (!r.stag || tra(STAGIONI[r.stag], m)) && Object.keys(r.ing).every(i => !ING[i].mesi || tra(ING[i].mesi, m));
  const mese = (S, i = 0) => data(S.inizio, S.slot[i]?.d || 0).getMonth() + 1;
  const attivo = s => s.chi.some(Boolean);
  const ricettaDi = (S, i) => { const s = S.slot[i]; return RIC[s.da != null ? S.slot[s.da].r : s.r] || null; };
  // i giorni che la settimana prossima si è già presa non contano più in questa
  const ceduto = (S, i) => !!S.prossima && iso(data(S.inizio, S.slot[i].d)) >= S.prossima.inizio;
  const vale = (S, i) => attivo(S.slot[i]) && !ceduto(S, i);
  // un pasto già passato non si rimescola: il pranzo dalle 15, la cena dalle 22
  const passato = (S, i, ora = new Date()) => { const g = iso(data(S.inizio, S.slot[i].d)), o = iso(ora); return g < o || (g === o && ora.getHours() >= (i % 2 ? 22 : 15)); };
  const avanziDi = (S, i) => S.slot.map((s, j) => j).filter(j => S.slot[j].da === i && vale(S, j));
  const OSPITI = 12; // al massimo, per un pasto: `osp` nel pasto, porzioni normali in più
  const quote = (S, s) => s.chi.reduce((t, c, k) => t + (c ? S.persone[k].app : 0), s.osp || 0);
  // chi mangerà il piatto cucinato nello slot i, avanzi compresi
  const mangia = (S, i) => S.persone.filter((_, k) => S.slot[i].chi[k] || avanziDi(S, i).some(j => S.slot[j].chi[k]));
  const problemi = (S, i) => { const s = S.slot[i], r = ricettaDi(S, i); return !r ? [] : S.persone.filter((_, k) => s.chi[k]).map(p => [p, motivo(r, p)]).filter(x => x[1]); };
  const adatte = (S, i) => {
    const chi = mangia(S, i), box = avanziDi(S, i).length > 0;
    return D.ricette.filter(r => (!box || r.box) && chi.every(p => !motivo(r, p)));
  };

  /* ---------- Contorni, colazione e frutta ---------- */
  const LEGUMI = ['ceci', 'borlotti', 'cannellini', 'lenticchie', 'farinaceci'];
  // quanta verdura c'è già in un piatto. Il pomodoro della salsa conta, patate, cipolla e frutta no
  const NON_VERDURA = ['patate', 'cipolla', 'sedano', 'avocado', 'limone', ...Object.keys(D.frutta)], ANCHE_VERDURA = ['spinaci', 'piselli', 'passata', 'pelati'];
  const eVerdura = i => (ING[i].rep === 0 && !NON_VERDURA.includes(i)) || ANCHE_VERDURA.includes(i);
  const verdura = r => Object.entries(r.ing).reduce((t, [i, g]) => t + (eVerdura(i) ? g : 0), 0);
  // un piatto con meno di una porzione di verdura (circa 200 g) chiede un contorno
  const daContornare = r => !!r && !r.contorno && verdura(r) <= 150;
  const AMIDI = ['spaghetti', 'penne', 'pennesg', 'orecchiette', 'riso', 'basmati', 'farro', 'couscous', 'gnocchi', 'polenta', 'pane', 'piadina', 'quinoa', 'patate', 'ravioli', 'tagliatelle', 'spaghettiriso', ...LEGUMI];
  const contornoDi = (S, i) => CON[S.slot[i].con] || null;
  // i contorni che vanno bene a chi mangia nel pasto i
  const contorni = (S, i) => D.contorni.filter(c => S.persone.every((p, k) => !S.slot[i].chi[k] || !motivo(c, p)));
  // quanto un contorno sta bene con un piatto, da 0 a 1: di stagione, verdura diversa, niente patate con la pasta
  const accanto = (c, r, m, giorno) => (stagione(c, m) ? 1 : .02) * (Object.keys(c.ing).some(i => eVerdura(i) && i in r.ing) ? .08 : 1) * (c.amido && AMIDI.some(i => i in r.ing) ? .05 : 1) * (giorno % 6 && c.min > 30 ? .4 : 1);
  /* Il contorno per il piatto r nel pasto i, quando si cambia qualcosa a mano. A parità di stato dà sempre lo stesso, così il conto
     mostrato prima di cambiare piatto è quello vero. */
  function proposto(S, i, r) {
    const usati = {}; S.slot.forEach((s, j) => { if (j !== i && s.con) usati[s.con] = (usati[s.con] || 0) + 1; });
    const caso = c => { let h = i + 7; for (const x of r.id + c.id) h = (h * 31 + x.charCodeAt(0)) >>> 0; return .6 + h % 100 / 250; };
    const g = data(S.inizio, S.slot[i].d).getDay(), m = mese(S, i);
    return contorni(S, i).map(c => [accanto(c, r, m, g) * caso(c) / (1 + 2 * (usati[c.id] || 0)) / (1 + costo(S, c)), c.id]).sort((a, b) => b[0] - a[0])[0]?.[1] || '';
  }
  // il contorno giusto dopo aver messo il piatto r nel pasto i: resta quello di prima se serve ancora
  const conPiatto = (S, i, r) => { const c = contornoDi(S, i); return !S.contorni || !daContornare(r) ? undefined : c && contorni(S, i).includes(c) && accanto(c, r, mese(S, i), 0) > .1 ? c.id : proposto(S, i, r); };
  function abbina(S, i) { const s = S.slot[i], c = s.da == null ? conPiatto(S, i, RIC[s.r]) : s.con; if (c === undefined) delete s.con; else s.con = c; }

  const haColazione = p => !!p.col && !!(p.col.b || p.col.m.length), chiesto = S => S.persone.every(p => p.col && p.frutta !== undefined);
  // la bevanda scelta, o il caffè se nel frattempo quella non va più bene (chi diventa vegano e beveva latte)
  const beve = p => !p.col?.b ? null : motivo(BERE[p.col.b], p) ? BERE.caffe : BERE[p.col.b];
  const cibi = p => (p.col?.m || []).filter(x => !motivo(CIBO[x], p));
  // la colazione è passata dalle 11, la frutta a fine giornata
  const giornoDi = (S, i) => iso(data(S.inizio, S.slot[i].d));
  const colazionePassata = (S, i, ora = new Date()) => { const g = giornoDi(S, i), o = iso(ora); return g < o || (g === o && ora.getHours() >= 11); };
  const fruttaPassata = (S, i, ora = new Date()) => { const g = giornoDi(S, i), o = iso(ora); return g < o || (g === o && ora.getHours() >= 21); };
  const turno = (p, d, k) => { const l = cibi(p); return !haColazione(p) ? 0 : l.length ? l[(d + k) % l.length] : 'niente'; };
  const buonaPer = (f, p) => !motivo({ rango: 0, all: ING[f].all, ing: { [f]: 1 } }, p);
  // due o tre frutti di stagione per la settimana, che si alternano: pochi tipi, così se ne compra una quantità sensata
  function sceltaFrutta(S, caso = Math.random) {
    const chi = S.persone.filter(p => p.frutta > 0), m = mese(S), l = Object.keys(D.frutta), bene = l.filter(f => tra(ING[f].mesi || [1, 12], m));
    if (!chi.length) return [];
    const tutti = bene.filter(f => chi.every(p => buonaPer(f, p))), pool = tutti.length ? tutti : bene.filter(f => chi.some(p => buonaPer(f, p))), scelti = [];
    const euro = f => { const p = prezzo(S, f); return D.frutta[f] / (ING[f].ed || 1) * p.eur / (p.conf || 1000); };
    while (scelti.length < Math.min(3, pool.length)) {
      const resto = pool.filter(f => !scelti.includes(f)), w = resto.map(f => (inDispensa(S, f) ? 3 : 1) * (S.presi[f] ? 6 : 1) / (.15 + euro(f)) ** 1.5); let x = caso() * w.reduce((a, b) => a + b, 0), k = 0;
      while (k < resto.length - 1 && (x -= w[k]) > 0) k++; scelti.push(resto[k]);
    }
    return scelti;
  }
  // i frutti del giorno d, presi a turno da quelli della settimana
  const delGiorno = (S, scelti, d) => { const n = Math.min(scelti.length, 2, Math.max(0, ...S.persone.map(p => p.frutta || 0))); return Array.from({ length: n }, (_, j) => scelti[(d + j) % scelti.length]); };
  /* Riscrive colazione e frutta dei giorni ancora da venire. `cosa`: 'col' o 'fr'. Chi quel giorno fa colazione fuori resta fuori,
     a meno che prima non la facesse mai (`nuovi`: le persone per cui è la prima volta). */
  function rifornisci(S, cosa, nuovi = []) {
    let h = 7; for (const x of S.inizio) h = (h * 31 + x.charCodeAt(0)) >>> 0; // sempre la stessa scelta, così il conto mostrato prima di salvare è quello vero
    const scelti = cosa === 'fr' ? sceltaFrutta(S, () => (h = (h * 1664525 + 1013904223) >>> 0) / 4294967296) : null;
    for (let i = 0; i < S.slot.length; i += 2) {
      const s = S.slot[i]; if (ceduto(S, i)) continue;
      if (cosa === 'fr') { if (!fruttaPassata(S, i)) s.fr = delGiorno(S, scelti, s.d); }
      else if (!colazionePassata(S, i)) s.col = S.persone.map((p, k) => s.col?.[k] === 0 && !nuovi.includes(k) ? 0 : turno(p, s.d, k));
    }
  }
  // dopo un cambio di gusti o di chi mangia: contorni, colazioni e frutta che non vanno più bene si cambiano da soli
  function sistema(S) {
    let frutta = false;
    S.slot.forEach((s, i) => {
      if (ceduto(S, i)) return;
      const c = contornoDi(S, i); if (c && !passato(S, i) && !contorni(S, i).includes(c)) s.con = ricettaDi(S, i) ? proposto(S, i, ricettaDi(S, i)) : '';
      if (s.col && !colazionePassata(S, i)) s.col = s.col.map((x, k) => x && x !== 'niente' && motivo(CIBO[x], S.persone[k]) ? turno(S.persone[k], s.d, k) : x);
      if (s.fr && !fruttaPassata(S, i) && s.fr.some(f => S.persone.some(p => p.frutta > 0 && !buonaPer(f, p)))) frutta = true;
    });
    if (frutta) rifornisci(S, 'fr');
  }
  // quello che serve in un giorno oltre ai pasti: [ingrediente, grammi, per che cosa]
  function oltre(S, i) {
    const s = S.slot[i], l = []; if (i % 2 || ceduto(S, i)) return l;
    s.col?.forEach((x, k) => { if (!x) return; const p = S.persone[k];
      for (const [c, q] of [[beve(p), 1], [CIBO[x], p.app]]) if (c) for (const id in c.ing) l.push([id, c.ing[id] * q, 'colazione']); });
    if (s.fr?.length) S.persone.forEach(p => { const sue = s.fr.filter(f => buonaPer(f, p)); for (let n = 0; n < (sue.length ? p.frutta || 0 : 0); n++) { const f = sue[n % sue.length]; l.push([f, D.frutta[f], 'frutta']); } });
    return l;
  }

  // grammi da comprare per ogni ingrediente, scarti compresi, e i piatti che lo usano
  function servono(S) {
    const q = {};
    S.slot.forEach((s, i) => {
      const metti = (id, g, per) => { const x = q[id] ||= { g: 0, per: new Set() }; x.g += g / (ING[id].ed || 1); x.per.add(per); };
      for (const [id, g, per] of oltre(S, i)) metti(id, g, per);
      const k = vale(S, i) && quote(S, s); if (!k) return;
      for (const r of [ricettaDi(S, i), contornoDi(S, i)]) if (r) for (const id in r.ing) metti(id, r.ing[id] * k, r.nome);
    });
    return q;
  }
  const inDispensa = (S, id) => { const x = S.dispensa[id]; return x && giorni(x.data, S.inizio) <= DURA[id][0] ? x.g : 0; };

  /* Quanto comprare per avere almeno `g` grammi. Tolleranza del 5%: non si compra un pacco per 10 g.
     Con `resto` si parte da qualcosa che c'è già, quindi può bastare e non servire niente. */
  function quanto(id, p, g, resto) {
    const x = ING[id], su = n => Math.max(resto ? 0 : 1, Math.ceil(n - 0.05));
    if (p.conf) { const conf = su(g / p.conf); return { conf, pezzi: 0, compra: conf * p.conf }; }
    if (x.pz) { const pezzi = su(g * (x.ed || 1) / x.pz); return { conf: 0, pezzi, compra: pezzi * x.pz / (x.ed || 1) }; }
    return { conf: 0, pezzi: 0, compra: resto && g < 25 ? 0 : Math.ceil(g / 50) * 50 };
  }
  const costa = (p, g) => Math.round(g * p.eur / (p.conf || 1000) * 100) / 100;

  /* La lista. Ogni voce: `g` quello che serve oltre alla dispensa, `compra` quanto prenderne, `gia` quanto se n'è già preso se non basta più,
     `preso` spuntata, `coperta` basta la dispensa, `inutile` comprato ma il menù non lo usa più, `speso` il conto di tutto quello preso o da prendere. */
  function spesa(S) {
    const q = servono(S), voci = [], base = [];
    for (const id of new Set([...Object.keys(q), ...Object.keys(S.presi)])) {
      const x = ING[id], tutto = q[id]?.g || 0, preso = S.presi[id]; if (!tutto && !(preso > 0 && preso !== true)) continue;
      if (x.base) { base.push({ id, nome: x.nome }); continue; }
      const p = prezzo(S, id), disp = Math.min(tutto, inDispensa(S, id)), g = tutto - disp, c = preso > 0 && preso !== true ? preso : 0;
      let n = quanto(id, p, g - c, disp > 0 || c > 0); const manca = n.compra;
      if (c && !manca) n = { conf: p.conf ? Math.max(1, Math.round(c / p.conf)) : 0, pezzi: !p.conf && x.pz ? Math.round(c * (x.ed || 1) / x.pz) : 0, compra: c };
      voci.push({
        id, nome: x.nome, nota: x.nota, rep: x.rep, g, ...n, taglia: p.conf, formato: p.formato, eur: costa(p, n.compra), stima: !!p.circa, manca: p.origine === 'manca', casa: !!S.casa[id], per: [...(q[id]?.per || [])],
        disp, preso: preso === true || (c > 0 && !manca), gia: c && manca ? c : 0, coperta: !manca && !c, inutile: !tutto, avanza: Math.max(0, inDispensa(S, id) + c + manca - tutto), speso: costa(p, c + manca)
      });
    }
    voci.sort((a, b) => a.rep - b.rep || a.nome.localeCompare(b.nome, 'it'));
    return { voci, base, totale: voci.reduce((t, v) => t + (v.casa ? 0 : v.speso), 0) };
  }
  // prepara uno stato appena letto o ricevuto. Le spunte messe da una versione di prima non dicono quanto: vale quello che chiede la lista adesso
  function conta(S) {
    registra(S.ricette); varianti(S.persone);
    for (const w of [S, S.prossima]) if (w && Object.values(w.presi).includes(true)) {
      const l = spesa(w === S ? S : dopo(S)).voci;
      for (const id in w.presi) if (w.presi[id] === true) { const v = l.find(v => v.id === id); if (v?.compra) w.presi[id] = Math.round(v.compra); else delete w.presi[id]; }
    }
    return S;
  }

  /* ---------- Da una settimana all'altra ---------- */
  // quello che resterà in dispensa il giorno in cui comincia un'altra settimana: c'era + comprato - mangiato fino ad allora
  function rimanenze(S, fino) {
    const q = servono({ ...S, prossima: { inizio: fino } }), r = {}, resti = S.prossima?.inizio === fino ? S.prossima.resti : {};
    for (const id of new Set([...Object.keys(S.dispensa), ...Object.keys(S.presi)])) {
      if (!(id in DURA)) continue;
      const preso = S.presi[id], c = preso === true ? spesa(S).voci.find(v => v.id === id)?.compra || 0 : preso || 0, chiusa = DURA[id][1];
      let g = inDispensa(S, id) + c - (q[id]?.g || 0); if (chiusa) g = Math.floor(g / chiusa + 0.05) * chiusa;
      if (g >= (ING[id].conf || 1000) * 0.08) r[id] = { g: Math.round(g), data: g > c ? S.dispensa[id].data : S.inizio };
    }
    for (const id in resti) if (resti[id] > 0) r[id] = { g: resti[id], data: S.inizio }; else delete r[id];
    return r;
  }
  const mangiati = (S, fino) => [...new Set(S.slot.map((_, i) => i).filter(i => attivo(S.slot[i]) && iso(data(S.inizio, S.slot[i].d)) < fino).map(i => ricettaDi(S, i)?.id).filter(Boolean))];
  function ricordati(S, fino) {
    const l = mangiati(S, fino), tutti = l.length ? { ...S.storico, [S.inizio]: l } : S.storico;
    return Object.fromEntries(Object.entries(tutti).filter(([k]) => giorni(k, fino) <= 35)); // bastano cinque settimane
  }
  // la settimana prossima come sarà quando comincia: stessi gusti e prezzi, con quello che questa le lascia
  const dopo = S => ({ ...S, ...S.prossima, prossima: null, dispensa: rimanenze(S, S.prossima.inizio), storico: ricordati(S, S.prossima.inizio) });
  // chiude la settimana in corso il giorno `fino`: avanzi in dispensa, piatti nello storico
  const chiudi = (S, fino) => { const d = rimanenze(S, fino), s = ricordati(S, fino); S.dispensa = d; S.storico = s; S.presi = {}; };
  /* Arrivato il suo giorno, la settimana preparata prende il posto di quella in corso. Il risultato dipende solo dallo stato,
     così due telefoni collegati che lo fanno ciascuno per conto suo arrivano allo stesso punto. */
  function avanza(S, giorno = oggi()) {
    const p = S.prossima; if (!p) return false;
    if (S.inizio >= p.inizio) { S.prossima = null; return true; } // l'altro telefono, con una versione di prima, ne ha già cominciata un'altra
    if (giorno < p.inizio) return false;
    const prima = nostre; registra(S.ricette); chiudi(S, p.inizio); registra(prima); // può essere lo stato dell'altro telefono, con ricette non ancora arrivate qui
    Object.assign(S, { inizio: p.inizio, slot: p.slot, presi: p.presi, casa: p.casa, extra: S.extra.filter(x => !x.ok), prossima: null });
    return true;
  }
  // quante settimane fa si è mangiata ogni ricetta; quelle della settimana già preparata contano come vicine
  function recenti(S) {
    const r = {}; for (const id of S.prossima ? S.prossima.slot.map(s => s.r) : []) if (id) r[id] = 1;
    for (const k in S.storico) { const n = Math.max(1, Math.round(giorni(k, S.inizio) / 7)); for (const id of S.storico[k]) r[id] = Math.min(r[id] || 99, n); }
    return r;
  }

  function pesata(lista, peso) {
    const w = lista.map(peso); let x = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < lista.length; i++) if ((x -= w[i]) <= 0) return lista[i];
    return lista[lista.length - 1];
  }
  const ESTRO = 5;
  const legame = r => r.gruppo === 'Vegetariani' ? (Object.keys(r.ing).find(k => ['uova', 'ceci', 'borlotti', 'cannellini', 'lenticchie', 'tofu'].includes(k)) || 'verdura') : r.gruppo;

  /* Cerca tra molte settimane casuali quella che rispetta budget, gusti e varietà, evitando i piatti delle ultime settimane.
     I pasti già passati o ceduti alla prossima restano com'erano, e si preferisce quello che è già stato comprato e andrebbe a male. */
  function genera(S, tentativi = 260) {
    varianti(S.persone);
    const vecchi = S.slot.length ? S.slot : null, slot = [], fermi = new Set();
    for (let d = 0; d < 7; d++) for (const m of ['pranzo', 'cena']) {
      const i = slot.length, v = vecchi && vecchi[i], g = data(S.inizio, d).getDay();
      if (v && (passato(S, i) || ceduto(S, i))) { fermi.add(i); slot.push({ ...v, chi: [...v.chi] }); continue; }
      const spento = m === 'pranzo' && !S.pranzi, giaIeri = fermi.has(i - 1); // la cena di ieri è già cucinata: a pranzo si usa solo se era doppia
      const s = { d, m, chi: spento || (!v && !i && S.inizio === oggi() && new Date().getHours() >= 15) ? [0, 0] : v && !v.spento ? [...v.chi] : [1, 1], r: null, da: null, fisso: false };
      if (v?.osp) s.osp = v.osp;
      if (m === 'pranzo') {
        if (v && colazionePassata(S, i)) { if (v.col) s.col = v.col; } else if (S.persone.some(p => p.col)) s.col = S.persone.map((p, k) => (v?.col?.[k] === 0 && haColazione(p)) || (!i && !v && S.inizio === oggi() && new Date().getHours() >= 11) ? 0 : turno(p, d, k));
        if (v?.fr && fruttaPassata(S, i)) s.fr = v.fr;
      }
      if (v?.fisso && 'con' in v) s.con = v.con;
      if (spento) s.spento = true;
      else if (v && v.fisso && !v.spento) { s.fisso = true; s.r = v.da != null ? null : v.r; s.da = v.da; if (v.da != null && !vecchi[v.da].fisso && !fermi.has(v.da)) { s.r = vecchi[v.da].r; s.da = null; } }
      else if (m === 'pranzo' && S.avanzi && d > 0 && g > 0 && g < 6 && (!giaIeri || v.da === i - 1)) s.da = i - 1;
      else if (giaIeri && v.da === i - 1 && !v.spento) s.da = i - 1;
      slot.push(s);
    }
    const P = { ...S, slot };
    // una cena bloccata che non si conserva non può diventare il pranzo di domani
    slot.forEach(s => { if (s.da != null && slot[s.da].fisso && !fermi.has(s.da) && !RIC[slot[s.da].r]?.box) s.da = null; });
    // se nessuna ricetta va bene per tutti anche il giorno dopo, il pranzo si cucina a parte
    slot.forEach(s => { if (s.da != null && !slot[s.da].fisso && !fermi.has(s.da) && !adatte(P, s.da).length) s.da = null; });
    const liberi = slot.map((_, i) => i).filter(i => !fermi.has(i) && !slot[i].fisso && slot[i].da == null && !slot[i].spento);
    const pool = Object.fromEntries(liberi.map(i => [i, adatte(P, i)]));
    slot.forEach((s, i) => { if (s.fisso && !fermi.has(i) && !('con' in s)) abbina(P, i); });
    // la frutta si sceglie per tutta la settimana; quella dei giorni passati resta
    const giornate = S.persone.some(p => p.frutta !== undefined) ? slot.filter((s, i) => s.m === 'pranzo' && !(vecchi && fruttaPassata(P, i)) && !ceduto(S, i)) : [], fruttate = () => { const l = sceltaFrutta(P); for (const s of giornate) s.fr = delGiorno(P, l, s.d); };
    fruttate();
    const lati = Object.fromEntries(liberi.map(i => [i, contorni(P, i)]));
    // un contorno a caso tra quelli adatti: meglio se diverso dagli altri della settimana, o se usa verdura già comprata
    function contorna(i) {
      const s = slot[i], r = RIC[s.r]; delete s.con; if (!S.contorni || !daContornare(r)) return;
      const usati = {}; slot.forEach((x, j) => { if (j !== i && x.con) usati[x.con] = (usati[x.con] || 0) + 1; });
      const g = data(S.inizio, s.d).getDay(), m = mese(P, i);
      s.con = lati[i].length ? pesata(lati[i], c => accanto(c, r, m, g) * [1, .35, .05][Math.min(2, usati[c.id] || 0)] * (1 + 2.5 * freschi.filter(x => x in c.ing).length) + 1e-6).id : '';
    }
    const pref = r => S.persone.filter(p => p.pref.includes(r.id)).length;
    const visti = recenti(S), RARO = [1, 0.04, 0.3, 0.65], freschi = Object.keys(S.presi).filter(id => !(id in DURA)), scorte = Object.keys(S.dispensa);
    /* Ogni volta un po' di piatti a caso partono avvantaggiati: senza, vincerebbero sempre gli stessi. A uno su venti, se è di stagione, tocca un aiuto
       grande, così prima o poi arrivano anche quelli che costano un po' di più o non sono degli stili scelti. */
    const estro = Object.fromEntries(D.ricette.map(r => [r.id, Math.random() < 1 / 20 && stagione(r, mese(P)) ? -3 : Math.random() * ESTRO]));
    // quanto ogni ricetta è adatta a ogni pasto: non cambia da un tentativo all'altro
    const voglia = Object.fromEntries(liberi.map(i => {
      const feriale = data(S.inizio, slot[i].d).getDay() % 6 > 0, m = mese(P, i);
      return [i, pool[i].map(r => (RARO[visti[r.id] || 0] ?? 1) * (1 + 1.5 * r.stili.filter(x => S.stili.includes(x)).length) * (1 + 0.8 * pref(r)) * (r.mia ? 2 : 1) * (stagione(r, m) ? 1 : 0.05)
        * (1 + 2.5 * freschi.filter(x => x in r.ing).length) * (1 + 0.3 * scorte.filter(x => x in r.ing).length) * (feriale && r.min > 35 ? 0.4 : 1) * (slot[i].m === 'pranzo' && feriale && r.min > 25 ? 0.4 : 1) * (estro[r.id] < 0 ? 4 : 1))];
    }));
    // quanto è lontana dall'ideale la settimana scritta adesso in `slot`: più è basso, meglio è
    const ce = g => liberi.some(i => pool[i].some(r => r.gruppo === g)), pesceSi = ce('Pesce'), carneSi = ce('Carne'), pasti = slot.filter((s, i) => vale(P, i)).length;
    const oltreMisura = (n, min, max) => Math.max(0, min - n, n - max);
    function voto(usate) {
      const conto = spesa(P), tot = conto.totale; let v = (tot > S.budget ? 8 + (tot - S.budget) * 4 : 0);
      for (const id in usate) v += (usate[id] - 1) * 8;
      let ieri = ''; for (const s of slot) if (s.con) { if (s.con === ieri) v += 3; ieri = s.con; } // non lo stesso contorno due volte di fila
      for (const i of liberi) v += ([0, 6, 2, 0.5][visti[slot[i].r] || 0] || 0) + (estro[slot[i].r] || 0);
      // il fresco che avanzerebbe: se è già comprato pesa di più
      for (const x of conto.voci) if (x.avanza && !x.casa && !(x.id in DURA)) v += x.speso * Math.min(1, x.avanza / (x.compra + x.gia)) * (x.preso || x.gia ? 3 : 1.2);
      let prima = null, pesce = 0, legumi = 0, carne = 0, rossa = 0;
      slot.forEach((s, i) => {
        const r = vale(P, i) && ricettaDi(P, i); if (!r) return;
        if (r.gruppo === 'Pesce') pesce++; if (LEGUMI.some(x => x in r.ing)) legumi++; if (r.gruppo === 'Carne') { carne++; if (!('pollo' in r.ing)) rossa++; }
        if (s.da != null) return;
        if (prima) v += (legame(r) === legame(prima) ? 3 : 0) + (r.img[0] === prima.img[0] ? 1.5 : 0);
        v -= r.stili.filter(x => S.stili.includes(x)).length * 0.8 + pref(r) * 0.8; prima = r;
      });
      // un equilibrio di massima tra pesce, legumi e carne rossa o salumi (frequenze consigliate da IEO Smartfood), se la dieta lo permette
      if (pasti > 4) v += (pesceSi ? 2.5 * oltreMisura(pesce, 2, 4) : 0) + 1.5 * oltreMisura(legumi, 3, 14) + (carneSi ? 2 * oltreMisura(carne, 1, 5) : 0) + 2 * oltreMisura(rossa, 0, 2);
      for (const i of liberi) if (slot[i].r && !stagione(RIC[slot[i].r], mese(P, i))) v += 4;
      return v;
    }
    // prima settimane a caso, poi si ritocca la migliore cambiando un piatto o due alla volta
    let meglio = null, best = Infinity;
    for (let t = 0; t < tentativi; t++) {
      const ritocco = meglio && t > tentativi * 0.4 && liberi.length > 1, cambia = ritocco ? new Set([liberi[Math.random() * liberi.length | 0], ...(Math.random() < 0.35 ? [liberi[Math.random() * liberi.length | 0]] : [])]) : null;
      const usate = {}; slot.forEach((s, i) => { if (ritocco && !fermi.has(i) && !s.fisso) { s.r = cambia.has(i) ? null : meglio[i].r; if (meglio[i].con === undefined) delete s.con; else s.con = meglio[i].con; } if (ritocco && s.m === 'pranzo' && meglio[i].fr) s.fr = meglio[i].fr; if ((s.fisso || fermi.has(i) || ritocco) && s.r) usate[s.r] = (usate[s.r] || 0) + 1; });
      for (const i of cambia || liberi) {
        const r = pool[i].length ? pesata(pool[i], (r, k) => (usate[r.id] ? 0.02 : 1) * voglia[i][k]) : null;
        slot[i].r = r && r.id; if (r) usate[r.id] = (usate[r.id] || 0) + 1;
      }
      // quando si ritocca, a volte si cambiano anche un contorno o la frutta
      for (const i of cambia || liberi) contorna(i);
      if (ritocco) { if (Math.random() < .4) contorna(liberi[Math.random() * liberi.length | 0]); if (Math.random() < .15) fruttate(); }
      const v = voto(usate);
      if (v < best) { best = v; meglio = slot.map(s => ({ ...s, chi: [...s.chi] })); }
    }
    return meglio;
  }

  // totale della spesa se nello slot i ci fosse la ricetta id
  const seCambio = (S, i, id) => { const T = { ...S, slot: S.slot.map((s, j) => j === i ? { ...s, r: id, da: null } : s) }; abbina(T, i); return spesa(T).totale; };
  const seContorno = (S, i, id) => spesa({ ...S, slot: S.slot.map((s, j) => j === i ? { ...s, con: id } : s) }).totale;

  return { D, ING, RIC, STILI, DURA, registra, valida, completa, piatto, disegno, aggiungiIngredienti, varianti, data, iso, oggi, giorni, sigla, nuovo, ripulito, negozio, prezzo, stima, alKg, paragoni, confronto, costo, motivo, stagione, mese, attivo, vale, ceduto, passato, ricettaDi, avanziDi, inDispensa, conta, rimanenze, dopo, chiudi, avanza, recenti, quote, problemi, adatte, spesa, genera, seCambio, OSPITI, LEGUMI, mangia,
    CON, BERE, CIBO, contornoDi, contorni, accanto, abbina, seContorno, haColazione, chiesto, beve, turno, cibi, buonaPer, colazionePassata, fruttaPassata, rifornisci, sistema, daContornare };
})();
