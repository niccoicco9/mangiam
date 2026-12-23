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
assert.ok(Math.abs(L.spesa(S).totale - (prima - v.eur + Math.round(v.conf * 999) / 100)) < 0.001);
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
  assert.ok(L.spesa({ ...T, negozio: 'penny', prezzi: {} }).voci.every(y => y.stima)); // senza scontrini, fuori da Conad è tutto indicativo
  function D(id) { return L.D.ricette.find(r => id in r.ing); }
}

// salvare e rileggere non cambia nulla; quello che non torna si scarta
const copia = x => JSON.parse(JSON.stringify(x));
assert.deepEqual(L.ripulito(copia(S)), S);
for (const guasta of [x => x.v = 2, x => x.slot.pop(), x => x.persone.pop(), x => x.negozio = 'boh', x => x.budget = 'tanto', x => x.slot[3].chi = null, x => x.slot[2].da = 40, x => x.persone[0].dieta = 'boh', x => x.extra = [{}]]) { const x = copia(S); guasta(x); assert.equal(L.ripulito(x), null, String(guasta)); }
assert.equal(L.ripulito(null), null);

// una ricetta tolta dai dati lascia il pasto vuoto, senza rompere il resto
const x = copia(S), i = x.slot.findIndex(s => s.r); x.slot[i].r = 'sparita'; x.persone[0].pref = ['sparita'];
const y = L.ripulito(x); assert.equal(y.slot[i].r, null); assert.deepEqual(y.persone[0].pref, []); L.spesa(y); L.genera(y, 5);
// ogni foto elencata esiste, è di una ricetta vera ed è tra quelle tenute per l'uso senza rete
(0, eval)(fs.readFileSync(path.join(__dirname, '../foto.js'), 'utf8'));
const sw = fs.readFileSync(path.join(__dirname, '../sw.js'), 'utf8');
for (const [id, f] of Object.entries(window.FOTO)) { assert.ok(L.RIC[id], id); assert.ok(fs.existsSync(path.join(__dirname, `../foto/${f.f}.webp`)), id); assert.ok(sw.includes(`"foto/${f.f}.webp"`), id); }
console.log('tutto bene');
