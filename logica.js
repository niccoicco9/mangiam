/* Regole dell'app, senza interfaccia: compatibilità, prezzi, spesa, generazione del menù. */
window.Logica = (() => {
  const D = window.DATI, ING = D.ingredienti;
  const RIC = Object.fromEntries(D.ricette.map(r => [r.id, r]));
  const RANGO = { v: 0, l: 1, c: 2, f: 3, m: 4 };
  const LIMITE = { vegano: 0, vegetariano: 1, pescetariano: 3, tutto: 4 };
  const STILI = { veloci: 'Veloci', proteici: 'Proteici', leggeri: 'Leggeri', classici: 'Classici italiani', economici: 'Economici', asporto: "Voglia d'asporto" };

  // valori derivati dagli ingredienti, mai scritti a mano
  for (const r of D.ricette) {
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
    r.stili = [...r.stile, r.min <= 25 && 'veloci', n.p >= 30 && 'proteici', n.kcal <= 530 && 'leggeri', eur <= 1.35 && 'economici'].filter(Boolean);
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
    spaghettiriso: [180], mais: [365, 140]
  };

  /* Una settimana è { inizio, slot, presi, casa }. Quella in corso sta direttamente nello stato, quella preparata in anticipo in `prossima`
     (con in più `resti`: le correzioni a quello che ci si aspetta di trovare in dispensa quando comincia).
     presi: { ingrediente: grammi comprati }, oppure true se spuntato con una versione di prima. casa: ce l'abbiamo già, senza dire quanto.
     dispensa: { ingrediente: { g, data } }, quello che c'era all'inizio della settimana in corso e la data della spesa da cui viene.
     storico: { inizio di una settimana passata: [ricette mangiate] }. */
  const nuovo = () => ({
    v: 1, pronto: false,
    persone: [
      { nome: 'Persona 1', dieta: 'tutto', no: [], odia: [], app: 1, pref: [] },
      { nome: 'Persona 2', dieta: 'tutto', no: [], odia: [], app: 1, pref: [] }],
    negozio: 'conad', budget: 70, pranzi: true, avanzi: true, stili: ['classici', 'veloci'],
    inizio: oggi(), slot: [], casa: {}, presi: {}, extra: [], prossima: null, dispensa: {}, storico: {},
    prezzi: {} // corretti a mano: { negozio: { ingrediente: { eur, conf, data } } }
  });

  // uno stato salvato o ricevuto da un altro telefono, reso compatibile con le ricette di oggi; null se non è leggibile
  function ripulito(x) {
    try {
      if (x?.v !== 1) return null;
      const S = { ...nuovo(), ...structuredClone(x) };
      const persona = p => typeof p.nome === 'string' && p.dieta in LIMITE && p.app > 0 && [p.no, p.odia, p.pref].every(Array.isArray);
      const posto = (s, i, slot) => s.d === i >> 1 && s.m === (i % 2 ? 'cena' : 'pranzo') && Array.isArray(s.chi) && s.chi.length === 2 && (s.da == null || (slot[s.da] && slot[s.da].da == null)), GIORNO = /^\d{4}-\d\d-\d\d$/;
      if (S.persone.length !== 2 || !S.persone.every(persona) || ![0, 14].includes(S.slot.length) || !S.slot.every(posto) || (S.pronto && !S.slot.length)
        || !GIORNO.test(S.inizio) || !(S.budget > 0) || !D.negozi.some(n => n.id === S.negozio) || !Array.isArray(S.stili) || !S.extra.every(e => typeof e.t === 'string')) return null;
      S.extra.forEach(e => { e.id ||= sigla(); }); // le liste salvate prima della condivisione non l'avevano
      // le parti aggiunte dopo: se non tornano si scartano da sole, senza perdere il resto
      const p = S.prossima; S.prossima = p && GIORNO.test(p.inizio) && p.slot?.length === 14 && p.slot.every(posto) ? { inizio: p.inizio, slot: p.slot, presi: p.presi || {}, casa: p.casa || {}, resti: p.resti || {} } : null;
      for (const w of [S, S.prossima]) if (w) {
        w.slot.forEach(s => { if (s.r && !RIC[s.r]) { s.r = null; s.fisso = false; } });
        for (const id in w.presi) if (!(id in ING) || !(w.presi[id] === true || w.presi[id] > 0)) delete w.presi[id];
      }
      if (S.prossima) for (const id in S.prossima.resti) if (!(id in DURA) || !(S.prossima.resti[id] >= 0)) delete S.prossima.resti[id];
      for (const id in S.dispensa) if (!(id in DURA) || !(S.dispensa[id]?.g > 0) || !GIORNO.test(S.dispensa[id].data)) delete S.dispensa[id];
      for (const k in S.storico) if (!GIORNO.test(k) || !Array.isArray(S.storico[k])) delete S.storico[k];
      S.persone.forEach(p => { p.no = p.no.filter(a => a in D.allergeni); p.odia = p.odia.filter(i => i in ING); p.pref = p.pref.filter(r => r in RIC); });
      for (const n in S.prezzi) for (const i in S.prezzi[n]) if (!(i in ING) || !(S.prezzi[n][i].eur > 0)) delete S.prezzi[n][i];
      return S;
    } catch { return null; }
  }

  /* Tutti i prezzi passano da qui: prima quello scritto da voi per quel supermercato, poi quello degli scontrini
     (`listini`, con il solo mese), poi il listino generale adattato al negozio. Uno scontrino di un mese successivo
     vale più di un prezzo scritto a mano. `eur` è a confezione, oppure al chilo se manca `conf`. `circa`: stimato, o letto da Conad e adattato a un altro negozio. */
  const negozio = S => D.negozi.find(n => n.id === S.negozio);
  function prezzo(S, id) {
    const x = ING[id], mio = S.prezzi[S.negozio]?.[id], sc = x.listini?.[S.negozio];
    const taglia = y => y.conf > 0 && y.conf !== x.conf ? { conf: y.conf, formato: y.formato } : { conf: x.conf, formato: x.formato };
    if (mio && !(sc && sc.data > mio.data)) return { ...taglia(mio), eur: mio.eur, origine: 'vostro', data: mio.data };
    if (sc) return { ...taglia(sc), eur: sc.eur, origine: 'scontrino', data: sc.data };
    return { ...taglia({}), eur: x.eur * negozio(S).indice, origine: x.prezzo.fonte === 'stima' ? 'stima' : 'letto', circa: x.prezzo.fonte === 'stima' || S.negozio !== 'conad', data: x.prezzo.data, prodotto: x.prezzo.prodotto, url: x.prezzo.url };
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
  const quote = (S, s) => s.chi.reduce((t, c, k) => t + (c ? S.persone[k].app : 0), 0);
  // chi mangerà il piatto cucinato nello slot i, avanzi compresi
  const mangia = (S, i) => S.persone.filter((_, k) => S.slot[i].chi[k] || avanziDi(S, i).some(j => S.slot[j].chi[k]));
  const problemi = (S, i) => { const s = S.slot[i], r = ricettaDi(S, i); return !r ? [] : S.persone.filter((_, k) => s.chi[k]).map(p => [p, motivo(r, p)]).filter(x => x[1]); };
  const adatte = (S, i) => {
    const chi = mangia(S, i), box = avanziDi(S, i).length > 0;
    return D.ricette.filter(r => (!box || r.box) && chi.every(p => !motivo(r, p)));
  };

  // grammi da comprare per ogni ingrediente, scarti compresi, e i piatti che lo usano
  function servono(S) {
    const q = {};
    S.slot.forEach((s, i) => {
      const r = ricettaDi(S, i), k = vale(S, i) && quote(S, s); if (!r || !k) return;
      for (const [id, g] of Object.entries(r.ing)) { const x = q[id] ||= { g: 0, per: new Set() }; x.g += g * k / (ING[id].ed || 1); x.per.add(r.nome); }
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
        id, nome: x.nome, nota: x.nota, rep: x.rep, g, ...n, taglia: p.conf, formato: p.formato, eur: costa(p, n.compra), stima: !!p.circa, casa: !!S.casa[id], per: [...(q[id]?.per || [])],
        disp, preso: preso === true || (c > 0 && !manca), gia: c && manca ? c : 0, coperta: !manca && !c, inutile: !tutto, avanza: Math.max(0, inDispensa(S, id) + c + manca - tutto), speso: costa(p, c + manca)
      });
    }
    voci.sort((a, b) => a.rep - b.rep || a.nome.localeCompare(b.nome, 'it'));
    return { voci, base, totale: voci.reduce((t, v) => t + (v.casa ? 0 : v.speso), 0) };
  }
  // le spunte messe da una versione di prima non dicono quanto: vale quello che chiede la lista adesso
  function conta(S) {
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
    chiudi(S, p.inizio);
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
  const legame = r => r.gruppo === 'Vegetariani' ? (Object.keys(r.ing).find(k => ['uova', 'ceci', 'borlotti', 'cannellini', 'lenticchie', 'tofu'].includes(k)) || 'verdura') : r.gruppo;

  /* Cerca tra molte settimane casuali quella che rispetta budget, gusti e varietà, evitando i piatti delle ultime settimane.
     I pasti già passati o ceduti alla prossima restano com'erano, e si preferisce quello che è già stato comprato e andrebbe a male. */
  function genera(S, tentativi = 260) {
    const vecchi = S.slot.length ? S.slot : null, slot = [], fermi = new Set();
    for (let d = 0; d < 7; d++) for (const m of ['pranzo', 'cena']) {
      const i = slot.length, v = vecchi && vecchi[i], g = data(S.inizio, d).getDay();
      if (v && (passato(S, i) || ceduto(S, i))) { fermi.add(i); slot.push({ ...v, chi: [...v.chi] }); continue; }
      const spento = m === 'pranzo' && !S.pranzi, giaIeri = fermi.has(i - 1); // la cena di ieri è già cucinata: a pranzo si usa solo se era doppia
      const s = { d, m, chi: spento || (!v && !i && S.inizio === oggi() && new Date().getHours() >= 15) ? [0, 0] : v && !v.spento ? [...v.chi] : [1, 1], r: null, da: null, fisso: false };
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
    const pref = r => S.persone.filter(p => p.pref.includes(r.id)).length;
    const visti = recenti(S), RARO = [1, 0.04, 0.3, 0.65], freschi = Object.keys(S.presi).filter(id => !(id in DURA)), scorte = Object.keys(S.dispensa);
    // quanto ogni ricetta è adatta a ogni pasto: non cambia da un tentativo all'altro
    const voglia = Object.fromEntries(liberi.map(i => {
      const feriale = data(S.inizio, slot[i].d).getDay() % 6 > 0, m = mese(P, i);
      return [i, pool[i].map(r => (RARO[visti[r.id] || 0] ?? 1) * (1 + 1.5 * r.stili.filter(x => S.stili.includes(x)).length) * (1 + 0.8 * pref(r)) * (stagione(r, m) ? 1 : 0.05)
        * (1 + 2.5 * freschi.filter(x => x in r.ing).length) * (1 + 0.3 * scorte.filter(x => x in r.ing).length) * (feriale && r.min > 35 ? 0.4 : 1) * (slot[i].m === 'pranzo' && feriale && r.min > 25 ? 0.4 : 1))];
    }));
    let meglio = null, best = Infinity;
    for (let t = 0; t < tentativi; t++) {
      const usate = {}; slot.forEach((s, i) => { if ((s.fisso || fermi.has(i)) && s.r) usate[s.r] = 1; });
      for (const i of liberi) {
        const r = pool[i].length ? pesata(pool[i], (r, k) => (usate[r.id] ? 0.02 : 1) * voglia[i][k]) : null;
        slot[i].r = r && r.id; if (r) usate[r.id] = (usate[r.id] || 0) + 1;
      }
      const seq = slot.map((s, i) => s.da == null && vale(P, i) ? ricettaDi(P, i) : null).filter(Boolean);
      const conto = spesa(P), tot = conto.totale;
      let v = (tot > S.budget ? 8 + (tot - S.budget) * 4 : 0) + Object.values(usate).reduce((a, n) => a + (n - 1) * 8, 0);
      for (const i of liberi) v += [0, 6, 2, 0.5][visti[slot[i].r] || 0] || 0;
      for (const x of conto.voci) if (x.avanza && (x.preso || x.gia) && !(x.id in DURA)) v += x.speso * Math.min(1, x.avanza / (x.compra + x.gia)) * 3; // comprato e buttato
      seq.forEach((r, k) => {
        if (k && legame(r) === legame(seq[k - 1])) v += 3;
        if (k && r.img[0] === seq[k - 1].img[0]) v += 1.5;
        v -= r.stili.filter(x => S.stili.includes(x)).length * 0.8 + pref(r) * 0.8;
      });
      for (const i of liberi) if (slot[i].r && !stagione(RIC[slot[i].r], mese(P, i))) v += 4;
      if (v < best) { best = v; meglio = slot.map(s => ({ ...s, chi: [...s.chi] })); }
    }
    return meglio;
  }

  // totale della spesa se nello slot i ci fosse la ricetta id
  const seCambio = (S, i, id) => spesa({ ...S, slot: S.slot.map((s, j) => j === i ? { ...s, r: id, da: null } : s) }).totale;

  return { D, ING, RIC, STILI, DURA, data, iso, oggi, giorni, sigla, nuovo, ripulito, negozio, prezzo, costo, motivo, stagione, mese, attivo, vale, ceduto, passato, ricettaDi, avanziDi, inDispensa, conta, rimanenze, dopo, chiudi, avanza, recenti, quote, problemi, adatte, spesa, genera, seCambio };
})();
