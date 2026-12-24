/* node prove/prove.js — regole aggiunte alla versione web: prezzi corretti, settimane ricevute, foto. */
const fs = require('fs'), path = require('path'), assert = require('assert');
globalThis.window = {};
for (const f of ['dati.js', 'logica.js']) (0, eval)(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'));
const L = window.Logica, S = L.nuovo();
S.slot = L.genera(S, 40); S.pronto = true;

// un prezzo corretto vale solo nel supermercato in cui è stato scritto
const v = L.spesa(S).voci.find(x => x.conf), prima = L.spesa(S).totale;
S.prezzi = { conad: { [v.id]: { eur: 9.99, data: '2026-12-23' } } };
assert.equal(L.prezzo(S, v.id).origine, 'vostro');
{ const dopo = L.spesa(S), w = dopo.voci.find(x => x.id === v.id); assert.equal(w.eur, Math.round(w.conf * 999) / 100); assert.ok(Math.abs(dopo.totale - w.eur - (prima - v.eur)) <= (prima - v.eur) * .05); } // le altre stime si spostano di poco
assert.notEqual(L.prezzo({ ...S, negozio: 'lidl' }, v.id).origine, 'vostro');

// gli scontrini valgono solo nel loro supermercato, anche con una confezione diversa; un prezzo a mano recente vince
{
  const T = JSON.parse(JSON.stringify(S)), x = L.ING[v.id]; T.prezzi = {};
  x.listini = { conad: { eur: 5, conf: x.conf * 2, data: '2026-12' } };
  const w = L.spesa(T).voci.find(y => y.id === v.id);
  assert.equal(L.prezzo(T, v.id).origine, 'scontrino'); assert.equal(w.stima, false); assert.equal(w.taglia, x.conf * 2);
  assert.ok(w.compra >= w.g * .95 && Math.abs(w.eur - w.conf * 5) < .001); assert.ok(L.costo(T, D(v.id)) > 0);
  assert.notEqual(L.prezzo({ ...T, negozio: 'lidl' }, v.id).origine, 'scontrino');
  T.prezzi = { conad: { [v.id]: { eur: 4, conf: x.conf, data: '2026-12-02' } } }; assert.equal(L.prezzo(T, v.id).conf, x.conf); assert.equal(L.prezzo(T, v.id).origine, 'vostro');
  T.prezzi.conad[v.id].data = '2026-11-30'; assert.equal(L.prezzo(T, v.id).origine, 'scontrino');
  delete x.listini;
  function D(id) { return L.D.ricette.find(r => id in r.ing); }
}

// la stima: un prezzo visto in quel supermercato vale così com'è, quello di un altro è solo un indizio, e le correzioni insegnano
{
  const T = n => ({ ...L.nuovo(), negozio: n }), tutti = Object.keys(L.ING).filter(i => !L.ING[i].base);
  for (const n of L.D.negozi) for (const id of tutti) {
    const p = L.prezzo(T(n.id), id); assert.ok(p.eur > 0 && (p.conf === null || p.conf > 0), n.id + ' ' + id);
    if (p.circa) assert.ok(p.da <= p.eur && p.eur <= p.a, n.id + ' ' + id);
  }
  const x = L.ING.penne, prima = x.rilevati, mese = L.oggi().slice(0, 7); x.rilevati = { penny: { eur: 1, conf: 400, data: mese } };
  let p = L.prezzo(T('penny'), 'penne'); assert.deepEqual([p.origine, p.eur, p.conf, !!p.circa], ['rilevato', 1, 400, false]);
  p = L.prezzo(T('eurospin'), 'penne'); assert.deepEqual([p.origine, p.conf], ['stima', 400]); assert.ok(p.eur > .7 && p.eur <= 1.05);
  assert.equal(L.prezzo(T('coop'), 'penne').conf, x.conf); // la confezione di un discount non vale per un supermercato
  x.rilevati.penny.indizio = true; assert.equal(L.prezzo(T('penny'), 'penne').origine, 'stima'); // in offerta: aiuta e basta
  x.rilevati = { penny: { eur: 1, conf: 400, data: '2020-01' } }; assert.equal(L.prezzo(T('penny'), 'penne').origine, 'stima'); // troppo vecchio
  x.rilevati = prima;
  const C = T('coop'), base = L.prezzo(C, 'riso').eur, cari = tutti.filter(i => L.prezzo(C, i).circa && i !== 'riso').slice(0, 12);
  C.prezzi = { coop: Object.fromEntries(cari.map(i => { const q = L.prezzo(C, i); return [i, { eur: Math.round(q.eur * 120) / 100, conf: q.conf, data: L.oggi() }]; })) };
  const k = L.prezzo(C, 'riso').eur / base; assert.ok(k > 1.05 && k < 1.2, 'imparato ' + k); // dodici prezzi più alti del 20% alzano anche gli altri, ma meno
}

// salvare e rileggere non cambia nulla; quello che non torna si scarta
const copia = x => JSON.parse(JSON.stringify(x));
assert.deepEqual(L.ripulito(copia(S)), S);
for (const guasta of [x => x.v = 2, x => x.slot.pop(), x => x.persone.pop(), x => x.negozio = 'boh', x => x.budget = 'tanto', x => x.slot[3].chi = null, x => x.slot[2].da = 40, x => x.persone[0].dieta = 'boh', x => x.extra = [{}]]) { const x = copia(S); guasta(x); assert.equal(L.ripulito(x), null, String(guasta)); }
assert.equal(L.ripulito(null), null);

// una ricetta tolta dai dati lascia il pasto vuoto, senza rompere il resto
const x = copia(S), i = x.slot.findIndex(s => s.r); x.slot[i].r = 'sparita'; x.persone[0].pref = ['sparita'];
const y = L.ripulito(x); assert.equal(y.slot[i].r, null); assert.deepEqual(y.persone[0].pref, []); L.spesa(y); L.genera(y, 5);
// da una settimana all'altra: dispensa, piatti già mangiati, settimana preparata in anticipo
{
  const T = L.nuovo(), sett = (inizio, r) => Array.from({ length: 14 }, (_, i) => ({ d: i >> 1, m: i % 2 ? 'cena' : 'pranzo', chi: i % 2 && r[i >> 1] ? [1, 1] : [0, 0], r: r[i >> 1] || null, da: null, fisso: false }));
  T.pronto = true; T.inizio = '2027-01-04'; T.slot = sett(T.inizio, ['carbonara', 'pomodoro']);
  const voce = (S, id) => L.spesa(S).voci.find(x => x.id === id), spa = L.RIC.carbonara.ing.spaghetti;
  assert.ok(spa > 0); const a = voce(T, 'spaghetti'); assert.equal(a.preso, false);
  // una spunta di una versione di prima vale quanto chiede la lista; se il menù ne vuole di più, manca solo la differenza
  T.presi = { spaghetti: true }; assert.ok(voce(T, 'spaghetti').preso); L.conta(T); assert.equal(T.presi.spaghetti, a.compra);
  const resto = a.compra - a.g; assert.equal(L.rimanenze(T, '2027-01-11').spaghetti.g, Math.round(resto)); assert.equal(L.rimanenze(T, '2027-01-05').spaghetti.g, Math.round(a.compra - spa * 2));
  { const Z = copia(T); Z.slot = sett(Z.inizio, ['carbonara', 'carbonara', 'carbonara', 'carbonara']); const z = voce(Z, 'spaghetti'); assert.equal(z.preso, false); assert.equal(z.gia, a.compra); assert.ok(z.gia + z.compra >= z.g * .95); assert.ok(z.speso > z.eur); }
  { const Z = copia(T); Z.slot = sett(Z.inizio, ['risozucca']); const z = voce(Z, 'spaghetti'); assert.ok(z.inutile && z.preso); assert.ok(L.spesa(Z).totale >= z.speso); }
  // la settimana prossima parte prima che finisca questa: i giorni ceduti escono da questa spesa, e la sua conta gli avanzi
  T.prossima = { inizio: '2027-01-05', slot: sett('2027-01-05', ['carbonara']), presi: {}, casa: {}, resti: {} };
  assert.equal(L.vale(T, 1), true); assert.equal(L.vale(T, 3), false); assert.ok(!voce(T, 'passata') && !voce(T, 'pomodorini'));
  const N = L.dopo(T), n = voce(N, 'spaghetti'); assert.ok(n.disp > 0); assert.ok(n.coperta || n.g < spa * 2); assert.deepEqual(N.storico, { '2027-01-04': ['carbonara'] }); assert.equal(L.recenti(N).carbonara, 1);
  T.prossima.resti = { spaghetti: 0, riso: 700 }; assert.equal(L.dopo(T).dispensa.spaghetti, undefined); assert.equal(L.dopo(T).dispensa.riso.g, 700);
  assert.deepEqual(L.ripulito(copia(T)), T); T.prossima.presi = { uova: 330 }; T.extra = [{ id: 'a', t: 'Pane', ok: true }, { id: 'b', t: 'Sale', ok: false }];
  const prima = copia(T); assert.equal(L.avanza(T, '2027-01-04'), false); assert.deepEqual(T, prima);
  const attesa = L.dopo(T).dispensa; assert.equal(L.avanza(T, '2027-01-07'), true); assert.equal(T.inizio, '2027-01-05'); assert.equal(T.prossima, null); assert.deepEqual(T.presi, { uova: 330 }); assert.deepEqual(T.dispensa, attesa); assert.equal(T.extra.length, 1); assert.ok(L.ripulito(copia(T)));
  // una settimana cominciata dopo, da una versione di prima, fa cadere quella preparata
  { const Z = copia(prima); Z.inizio = '2027-01-08'; assert.equal(L.avanza(Z, '2027-01-08'), true); assert.equal(Z.inizio, '2027-01-08'); assert.equal(Z.prossima, null); }
  // quello che scade non si conta più; un barattolo aperto non si conserva
  T.dispensa = { uova: { g: 330, data: '2026-12-01' } }; assert.equal(L.inDispensa(T, 'uova'), 0);
  { const Z = copia(T); Z.prossima = null; Z.dispensa = {}; Z.slot = sett(Z.inizio, []); Z.presi = { ceci: 100 }; assert.deepEqual(L.rimanenze(Z, '2027-02-01'), {}); Z.presi = { ceci: 480, salmone: 250 }; assert.equal(L.rimanenze(Z, '2027-02-01').ceci.g, 480); assert.equal(L.rimanenze(Z, '2027-02-01').salmone, undefined); }
  // parti nuove illeggibili: si perdono solo quelle
  { const Z = copia(S); Object.assign(Z, { prossima: { inizio: 'boh' }, dispensa: { boh: 1 }, storico: { x: 1 } }); const y = L.ripulito(Z); assert.equal(y.prossima, null); assert.deepEqual(y.dispensa, {}); assert.deepEqual(y.slot, S.slot); }
  for (const id in L.DURA) assert.ok(L.ING[id], id);
}

// “Rimescola” a metà settimana: quello che è passato resta, e i piatti dell'ultima settimana non tornano
{
  const Vera = Date, ora = new Vera(2027, 0, 7, 16); globalThis.Date = class extends Vera { constructor(...a) { a.length ? super(...a) : super(+ora); } static now() { return +ora; } };
  const T = L.nuovo(); T.inizio = '2027-01-04'; T.slot = L.genera(T, 60); T.slot[2].chi = [1, 0];
  const p = copia(T.slot); T.slot = L.genera(T, 60); assert.deepEqual(T.slot.slice(0, 7), p.slice(0, 7)); assert.notDeepEqual(T.slot.slice(7), p.slice(7));
  let ripetuti = 0; for (let k = 0; k < 5; k++) { const Z = copia(T); L.chiudi(Z, '2027-01-11'); Z.inizio = '2027-01-11'; Z.slot = []; Z.slot = L.genera(Z, 60); ripetuti += Z.slot.filter(s => s.r && Z.storico['2027-01-04'].includes(s.r)).length; } assert.ok(ripetuti <= 2, 'ripetuti ' + ripetuti);
  const O = L.nuovo(); O.slot = L.genera(O, 20); assert.deepEqual(O.slot[0].chi, [0, 0]); assert.deepEqual(O.slot[1].chi, [1, 1]); // cominciata alle 16: il pranzo è passato
  globalThis.Date = Vera;
}

// ogni foto elencata esiste, è di una ricetta vera ed è tra quelle tenute per l'uso senza rete
(0, eval)(fs.readFileSync(path.join(__dirname, '../foto.js'), 'utf8'));
const sw = fs.readFileSync(path.join(__dirname, '../sw.js'), 'utf8');
for (const [id, f] of Object.entries(window.FOTO)) { assert.ok(L.RIC[id], id); assert.ok(fs.existsSync(path.join(__dirname, `../foto/${f.f}.webp`)), id); assert.ok(sw.includes(`"foto/${f.f}.webp"`), id); }

// stagioni: d'inverno niente piatti estivi nel menù, d'estate niente zuppe; ogni persona ha comunque abbastanza scelta
{
  const T = copia(L.nuovo()), r = L.RIC;
  assert.ok(L.stagione(r.cacioepepe, 1) && L.stagione(r.cacioepepe, 7)); assert.ok(!L.stagione(r.caprese, 12) && L.stagione(r.caprese, 7)); assert.ok(L.stagione(r.risozucca, 1) && !L.stagione(r.risozucca, 6));
  for (const [inizio, m] of [['2026-12-28', 12], ['2027-07-05', 7]]) {
    T.inizio = inizio; T.slot = []; const sl = L.genera(T, 120); assert.ok(sl.every(s => !s.r || L.stagione(r[s.r], m)), inizio);
    for (const no of [[], ['glutine'], ['latte']]) L.varianti([{ no }]), assert.ok(L.D.ricette.filter(x => L.stagione(x, m) && !x.all.some(a => no.includes(a))).length >= 20, m + no);
  }
}

// senza glutine: penne e salsa speciali solo se servono a qualcuno, e tornando indietro tutto è come prima
{
  const r = L.RIC, com_e = () => L.D.ricette.map(x => [x.id, x.nome, x.ing, x.all, Math.round(x.n.kcal)]);
  L.varianti([{ no: [] }, { no: ['latte'] }]); const prima = copia(com_e());
  assert.ok(L.D.ricette.every(x => !('pennesg' in x.ing) && !('tamari' in x.ing) && !/senza glutine/.test(x.nome)));
  assert.deepEqual([r.pennebroccoli.nome, r.pennebroccoli.ing.penne], ['Penne con broccoli e mandorle', 85]);
  L.varianti([{ no: [] }, { no: ['glutine'] }]);
  assert.deepEqual([r.pomodoro.nome, r.pomodoro.ing.pennesg, r.pomodoro.all], ['Penne senza glutine al pomodoro e ricotta', 90, ['latte']]); assert.ok('tamari' in r.tofuwok.ing && !r.tofuwok.all.includes('glutine')); assert.equal(r.ragulenticchie.nome, 'Penne senza glutine al ragù di lenticchie');
  assert.ok('spaghetti' in r.carbonara.ing); assert.ok(L.D.ricette.every(x => Object.keys(x.ing).every(i => L.ING[i])));
  L.varianti([{ no: [] }]); assert.deepEqual(com_e(), prima);
}

// ospiti: contano in dosi e spesa, restano rimescolando e passano all'altro telefono; un numero senza senso si scarta
{
  const T = copia(L.nuovo()); T.inizio = '2027-01-04'; T.slot = L.genera(T, 40); T.pronto = true; const i = T.slot.findIndex(s => s.r), g = Object.values(L.spesa(T).voci).reduce((t, v) => t + v.g, 0);
  T.slot[i].osp = 3; assert.equal(L.quote(T, T.slot[i]), 5); assert.ok(L.spesa(T).voci.reduce((t, v) => t + v.g, 0) > g); assert.deepEqual(L.ripulito(copia(T)), T);
  T.slot = L.genera(T, 40); assert.equal(T.slot[i].osp, 3); for (const x of [-1, 2.5, 'tre', 99]) { const Z = copia(T); Z.slot[i].osp = x; assert.ok(!('osp' in L.ripulito(Z).slot[i])); }
}

// il menù è equilibrato, non spreca troppo fresco e sta nel budget
{
  let pesce = 0, legumi = 0, spreco = 0, oltre = 0; const N = 12, T = copia(L.nuovo()); Object.assign(T, { negozio: 'penny', budget: 45, inizio: '2027-01-04' });
  for (let k = 0; k < N; k++) {
    T.slot = []; T.slot = L.genera(T); const p = T.slot.map((_, i) => L.ricettaDi(T, i)).filter(Boolean), c = L.spesa(T);
    pesce += p.filter(x => x.gruppo === 'Pesce').length >= 2; legumi += p.filter(x => ['ceci', 'borlotti', 'cannellini', 'lenticchie', 'farinaceci'].some(i => i in x.ing)).length >= 3; oltre += c.totale > 45;
    spreco += c.voci.reduce((t, x) => t + (x.id in L.DURA || !x.compra ? 0 : x.speso * x.avanza / x.compra), 0) / N;
  }
  assert.ok(pesce >= N - 2 && legumi >= N - 2 && oltre <= 1 && spreco < 3, JSON.stringify({ pesce, legumi, oltre, spreco }));
}

// telefoni collegati: quello che parte da uno arriva uguale all'altro, e il database lo accetta
{
  globalThis.localStorage = { getItem: () => null };
  (0, eval)(fs.readFileSync(path.join(__dirname, '../insieme.js'), 'utf8'));
  const I = window.Insieme, T = copia(S); T.extra = [{ id: 'a1', t: 'Caffè', ok: false }, { id: 'a2', t: 'Pane', ok: true }]; T.presi = { riso: true }; T.casa = { [v.id]: true }; T.persone[0].pref = [L.D.ricette[0].id];
  T.presi.uova = 330; T.dispensa = { penne: { g: 320, data: '2026-12-14' } }; T.storico = { '2026-12-14': ['carbonara'] }; T.prossima = { inizio: L.iso(L.data(T.inizio, 7)), slot: copia(T.slot), presi: { riso: 1000 }, casa: { penne: true }, resti: { riso: 0 } }; T.slot[1].osp = 2;
  const w = I.voci(T); assert.deepEqual(I.stato(w), T);
  assert.deepEqual(I.voci(I.stato(w)), w); assert.equal(I.stato({ ...w, settimana: '{' }), null); assert.equal(I.stato({}), null);
  const regole = JSON.parse(fs.readFileSync(path.join(__dirname, '../regole-database.json'), 'utf8')).rules.case.$codice;
  for (const k in w) { assert.ok(regole[k.split('/')[0]], k); assert.ok(!/[.$#\[\]]/.test(k), k); }
  assert.ok(w.settimana.length < 6000); assert.ok(JSON.stringify(L.D.ricette.map(r => r.id)).length < 4000); // anche con tutte le ricette tra i preferiti
  assert.equal(I.codiceIn('Ciao https://x.it/#casa=abcdefghijklmnopqrstuv grazie'), 'abcdefghijklmnopqrstuv');
}

// ricette scritte da loro: passano da un telefono all'altro, entrano in menù e spesa, e quello che non torna si scarta
{
  const I = window.Insieme, T = copia(S), id = 'mprova12345', ing = 'iprova12345', quante = L.D.ricette.length;
  const r = { nome: 'Pasta della nonna', min: 20, per: 4, tipo: 'corta', box: true, ing: { tagliatelle: 100, [ing]: 80 }, passi: ['Cuoci.'], foto: 'fprova12345', altri: { [ing]: { nome: 'Bottarga', tipo: 'f', all: ['pesce'], rep: 2 } } };
  assert.deepEqual(L.valida(r), r); assert.equal(L.valida({ ...r, ing: {} }), null); assert.equal(L.valida({ ...r, min: 'x' }), null); assert.equal(L.valida({ ...r, nome: ' ' }), null);
  const brutta = L.valida({ ...r, nome: '<b onclick="x">Pasta', altri: { [ing]: { ...r.altri[ing], nome: '"><img>' } } }); assert.ok(!/[<>"]/.test(brutta.nome + brutta.altri[ing].nome));
  assert.ok(!('foto' in L.valida({ ...r, foto: '../x' }))); assert.equal(L.valida({ ...r, passi: Array(9).fill('a'.repeat(1900)) }), null); // oltre il limite del database
  T.ricette = { [id]: r }; T.slot[1] = { ...T.slot[1], r: id, da: null, chi: [1, 1] }; T.slot.forEach(s => { if (s.da === 1) Object.assign(s, { da: null, r: L.D.ricette[0].id }); }); T.persone[0].pref = [id];
  const w = I.voci(T), via = I.stato(w); assert.deepEqual(via.ricette, T.ricette); assert.equal(via.slot[1].r, id); assert.deepEqual(via.persone[0].pref, [id]);
  assert.equal(L.D.ricette.length, quante); assert.ok(!L.RIC[id]); // controllare uno stato ricevuto non cambia quello in uso
  L.conta(T); const mia = L.RIC[id]; assert.deepEqual([mia.gruppo, mia.all.sort()], ['Pesce', ['glutine', 'pesce', 'uova']]); assert.ok(mia.parziale && !mia.stili.includes('economici'));
  assert.ok(L.motivo(mia, { ...T.persone[0], no: ['pesce'] })); assert.equal(L.spesa(T).voci.find(x => x.id === ing).manca, true);
  T.prezzi = { conad: { [ing]: { eur: 9, conf: 100, data: '2026-12-23' } } }; assert.equal(L.spesa(T).voci.find(x => x.id === ing).manca, false);
  const Z = I.stato({ ...w, ['ricette/' + id]: 'null' }); assert.equal(Z.slot[1].r, null); assert.deepEqual(Z.persone[0].pref, []); // eliminata dall'altro telefono
  L.registra({}); assert.equal(L.D.ricette.length, quante);
}
// contorni, colazione e frutta: nel menù, nella spesa e nel conto; una settimana di prima resta com'era
{
  const I = window.Insieme, T = copia(S); T.inizio = '2027-01-11'; T.slot = []; T.budget = 90;
  assert.ok(!L.chiesto(T)); T.slot = L.genera(T, 40); assert.ok(T.slot.every(s => !('col' in s) && !('fr' in s))); // finché non si è scelto non si contano
  for (const s of T.slot) assert.equal('con' in s, s.da == null && L.daContornare(L.RIC[s.r]), 'contorno solo dove serve');
  T.persone[0].col = { b: 'caffellatte', m: ['biscotti', 'yogurt'] }; T.persone[0].frutta = 2; T.persone[1].col = { b: '', m: [] }; T.persone[1].frutta = 0; T.slot = []; T.slot = L.genera(T, 40);
  assert.ok(T.slot.every((s, i) => i % 2 ? !s.col && !s.fr : s.col[1] === 0 && L.CIBO[s.col[0]] && s.fr.length === 2));
  const c = L.spesa(T), voce = id => c.voci.find(x => x.id === id), g = Object.entries(L.BERE.caffellatte.ing);
  for (const [id, q] of g) assert.ok(voce(id).g >= q * 7 - .01, id); assert.ok([...voce('biscotti').per].includes('colazione')); assert.ok(L.D.frutta[T.slot[0].fr[0]] && voce(T.slot[0].fr[0]));
  const senza = copia(T); senza.slot.forEach(s => { delete s.con; delete s.col; delete s.fr; }); assert.ok(L.spesa(senza).totale < c.totale);
  const fuori = copia(T); fuori.slot[4].col[0] = 0; assert.ok(L.spesa(fuori).voci.find(x => x.id === 'caffe').g < voce('caffe').g); // colazione al bar
  // passano da un telefono all'altro e quello che non torna si scarta da solo
  assert.deepEqual(I.stato(I.voci(T)), T); assert.deepEqual(L.ripulito(copia(T)), T); assert.ok(I.voci(T).settimana.length < 6000);
  const K = copia(T); K.slot[1].con = 'sparito'; K.slot[2].col = ['boh', 0]; K.slot[4].fr = ['boh']; K.persone[0].col.m = ['boh', 'yogurt']; K.persone[1].frutta = 9; K.slot[3].r = 'cinsalata';
  const Z = L.ripulito(K); assert.ok(!('con' in Z.slot[1]) && !Z.slot[2].col && !Z.slot[4].fr && Z.persone[1].frutta === undefined && Z.slot[3].r === null); assert.deepEqual(Z.persone[0].col.m, ['yogurt']);
  // il conto promesso prima di cambiare piatto o contorno è quello vero
  const i = T.slot.findIndex(s => s.con), altro = L.contorni(T, i).find(x => x.id !== T.slot[i].con).id, U = copia(T); const detto = L.seContorno(T, i, altro); U.slot[i].con = altro; assert.equal(L.spesa(U).totale, detto);
  const Q = copia(T), d2 = L.seCambio(T, i, 'carbonara'); Object.assign(Q.slot[i], { r: 'carbonara', da: null }); L.abbina(Q, i); assert.equal(L.spesa(Q).totale, d2);
  // chi cambia dieta non si ritrova cose che non mangia
  const V = copia(T); V.persone.forEach(p => { p.dieta = 'vegano'; p.no = ['glutine']; }); L.sistema(V);
  for (const [j, s] of V.slot.entries()) { if (s.con) assert.ok(L.contorni(V, j).includes(L.CON[s.con])); if (s.col?.[0] && s.col[0] !== 'niente') assert.ok(!L.motivo(L.CIBO[s.col[0]], V.persone[0])); }
  assert.equal(L.beve(V.persone[0]).id, 'caffe');
  T.contorni = false; T.slot = []; assert.ok(L.genera(T, 20).every(s => !s.con));
}
// un file con un errore di scrittura non deve uscire: per sw.js il telefono lo scarta in silenzio e resta alla versione vecchia
for (const f of fs.readdirSync(path.join(__dirname, '..')).filter(f => f.endsWith('.js'))) new (require('vm').Script)(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), { filename: f });
for (const f of JSON.parse(sw.match(/^const FILE = (.*);$/m)[1]).slice(1)) assert.ok(fs.existsSync(path.join(__dirname, '..', f)), f);
console.log('tutto bene');
