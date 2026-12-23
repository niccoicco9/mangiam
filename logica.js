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
  const sigla = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7); // in ordine di tempo

  const nuovo = () => ({
    v: 1, pronto: false,
    persone: [
      { nome: 'Persona 1', dieta: 'tutto', no: [], odia: [], app: 1, pref: [] },
      { nome: 'Persona 2', dieta: 'tutto', no: [], odia: [], app: 1, pref: [] }],
    negozio: 'conad', budget: 70, pranzi: true, avanzi: true, stili: ['classici', 'veloci'],
    inizio: oggi(), slot: [], casa: {}, presi: {}, extra: [],
    prezzi: {} // corretti a mano: { negozio: { ingrediente: { eur, conf, data } } }
  });

  // uno stato salvato o ricevuto da un altro telefono, reso compatibile con le ricette di oggi; null se non è leggibile
  function ripulito(x) {
    try {
      if (x?.v !== 1) return null;
      const S = { ...nuovo(), ...structuredClone(x) };
      const persona = p => typeof p.nome === 'string' && p.dieta in LIMITE && p.app > 0 && [p.no, p.odia, p.pref].every(Array.isArray);
      const posto = (s, i) => s.d === i >> 1 && s.m === (i % 2 ? 'cena' : 'pranzo') && Array.isArray(s.chi) && s.chi.length === 2 && (s.da == null || (S.slot[s.da] && S.slot[s.da].da == null));
      if (S.persone.length !== 2 || !S.persone.every(persona) || ![0, 14].includes(S.slot.length) || !S.slot.every(posto) || (S.pronto && !S.slot.length)
        || !/^\d{4}-\d\d-\d\d$/.test(S.inizio) || !(S.budget > 0) || !D.negozi.some(n => n.id === S.negozio) || !Array.isArray(S.stili) || !S.extra.every(e => typeof e.t === 'string')) return null;
      S.extra.forEach(e => { e.id ||= sigla(); }); // le liste salvate prima della condivisione non l'avevano
      S.slot.forEach(s => { if (s.r && !RIC[s.r]) { s.r = null; s.fisso = false; } });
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
  const avanziDi = (S, i) => S.slot.map((s, j) => j).filter(j => S.slot[j].da === i && attivo(S.slot[j]));
  const quote = (S, s) => s.chi.reduce((t, c, k) => t + (c ? S.persone[k].app : 0), 0);
  // chi mangerà il piatto cucinato nello slot i, avanzi compresi
  const mangia = (S, i) => S.persone.filter((_, k) => S.slot[i].chi[k] || avanziDi(S, i).some(j => S.slot[j].chi[k]));
  const problemi = (S, i) => { const s = S.slot[i], r = ricettaDi(S, i); return !r ? [] : S.persone.filter((_, k) => s.chi[k]).map(p => [p, motivo(r, p)]).filter(x => x[1]); };
  const adatte = (S, i) => {
    const chi = mangia(S, i), box = avanziDi(S, i).length > 0;
    return D.ricette.filter(r => (!box || r.box) && chi.every(p => !motivo(r, p)));
  };

  function spesa(S) {
    const q = {}, da = {};
    S.slot.forEach((s, i) => {
      const r = ricettaDi(S, i), k = quote(S, s); if (!r || !k) return;
      for (const [id, g] of Object.entries(r.ing)) { q[id] = (q[id] || 0) + g * k; (da[id] ||= new Set()).add(r.nome); }
    });
    const voci = [], base = [];
    for (const id in q) {
      const x = ING[id], g = q[id] / (x.ed || 1); // peso da comprare, scarti compresi
      if (x.base) { base.push({ id, nome: x.nome }); continue; }
      const p = prezzo(S, id);
      let compra, conf = 0, pezzi = 0;
      if (p.conf) { conf = Math.max(1, Math.ceil(g / p.conf - 0.05)); compra = conf * p.conf; } // 5% di tolleranza: non si compra un pacco per 10 g
      else if (x.pz) { pezzi = Math.ceil(q[id] / x.pz - 0.05); compra = pezzi * x.pz / (x.ed || 1); }
      else compra = Math.ceil(g / 50) * 50;
      const eur = Math.round((p.conf ? conf * p.eur : compra * p.eur / 1000) * 100) / 100;
      voci.push({ id, nome: x.nome, nota: x.nota, rep: x.rep, g, compra, conf, taglia: p.conf, formato: p.formato, pezzi, eur, stima: !!p.circa, casa: !!S.casa[id], per: [...da[id]] });
    }
    voci.sort((a, b) => a.rep - b.rep || a.nome.localeCompare(b.nome, 'it'));
    return { voci, base, totale: voci.reduce((t, v) => t + (v.casa ? 0 : v.eur), 0) };
  }

  function pesata(lista, peso) {
    const w = lista.map(peso); let x = Math.random() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < lista.length; i++) if ((x -= w[i]) <= 0) return lista[i];
    return lista[lista.length - 1];
  }
  const legame = r => r.gruppo === 'Vegetariani' ? (Object.keys(r.ing).find(k => ['uova', 'ceci', 'borlotti', 'cannellini', 'lenticchie', 'tofu'].includes(k)) || 'verdura') : r.gruppo;

  // cerca tra molte settimane casuali quella che rispetta budget, gusti e varietà
  function genera(S, tentativi = 260) {
    const vecchi = S.slot.length ? S.slot : null, slot = [];
    for (let d = 0; d < 7; d++) for (const m of ['pranzo', 'cena']) {
      const i = slot.length, v = vecchi && vecchi[i], g = data(S.inizio, d).getDay();
      const spento = m === 'pranzo' && !S.pranzi;
      const s = { d, m, chi: spento ? [0, 0] : v && !v.spento ? [...v.chi] : [1, 1], r: null, da: null, fisso: false };
      if (spento) s.spento = true;
      else if (v && v.fisso && !v.spento) { s.fisso = true; s.r = v.da != null ? null : v.r; s.da = v.da; if (v.da != null && !vecchi[v.da].fisso) { s.r = vecchi[v.da].r; s.da = null; } }
      else if (m === 'pranzo' && S.avanzi && d > 0 && g > 0 && g < 6) s.da = i - 1;
      slot.push(s);
    }
    const P = { ...S, slot };
    // una cena bloccata che non si conserva non può diventare il pranzo di domani
    slot.forEach(s => { if (s.da != null && slot[s.da].fisso && !RIC[slot[s.da].r]?.box) s.da = null; });
    // se nessuna ricetta va bene per tutti anche il giorno dopo, il pranzo si cucina a parte
    slot.forEach(s => { if (s.da != null && !slot[s.da].fisso && !adatte(P, s.da).length) s.da = null; });
    const liberi = slot.map((_, i) => i).filter(i => !slot[i].fisso && slot[i].da == null && !slot[i].spento);
    const pool = Object.fromEntries(liberi.map(i => [i, adatte(P, i)]));
    const pref = r => S.persone.filter(p => p.pref.includes(r.id)).length;
    let meglio = null, best = Infinity;
    for (let t = 0; t < tentativi; t++) {
      const usate = {}; slot.forEach(s => { if (s.fisso && s.r) usate[s.r] = 1; });
      for (const i of liberi) {
        const feriale = data(S.inizio, slot[i].d).getDay() % 6 > 0;
        const r = pool[i].length ? pesata(pool[i], r => (usate[r.id] ? 0.02 : 1) * (1 + 1.5 * r.stili.filter(x => S.stili.includes(x)).length) * (1 + 0.8 * pref(r)) * (stagione(r, mese(P, i)) ? 1 : 0.05) * (feriale && r.min > 35 ? 0.4 : 1) * (slot[i].m === 'pranzo' && feriale && r.min > 25 ? 0.4 : 1)) : null;
        slot[i].r = r && r.id; if (r) usate[r.id] = (usate[r.id] || 0) + 1;
      }
      const seq = slot.map((s, i) => s.da == null && attivo(s) ? ricettaDi(P, i) : null).filter(Boolean);
      const tot = spesa(P).totale;
      let v = (tot > S.budget ? 8 + (tot - S.budget) * 4 : 0) + Object.values(usate).reduce((a, n) => a + (n - 1) * 8, 0);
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

  return { D, ING, RIC, STILI, data, iso, oggi, sigla, nuovo, ripulito, negozio, prezzo, costo, motivo, stagione, mese, attivo, ricettaDi, avanziDi, quote, problemi, adatte, spesa, genera, seCambio };
})();
