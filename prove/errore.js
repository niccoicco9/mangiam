/* node prove/errore.js — quanto sbaglia la stima dei prezzi. Si nasconde ogni prezzo visto in un supermercato, lo si fa stimare
   con tutto il resto e si confronta. Accanto, il metodo di prima: listino generale per indice del supermercato. Da rilanciare quando cambiano i prezzi. */
const fs = require('fs'), path = require('path');
globalThis.window = {};
for (const f of ['dati.js', 'logica.js']) (0, eval)(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'));
const L = window.Logica, PRIMA = { penny: .83, eurospin: .77, conad: 1 };
const mediana = l => { l = [...l].sort((a, b) => a - b); const m = l.length >> 1; return l.length % 2 ? l[m] : (l[m - 1] + l[m]) / 2; }, pc = n => Math.round(n * 100) + '%';
for (const n in PRIMA) {
  const S = { ...L.nuovo(), negozio: n }, r = [];
  for (const [id, x] of Object.entries(L.ING)) {
    if (x.base) continue;
    const p = L.prezzo(S, id); if (p.circa) continue;
    const s = L.stima(S, id); if (!s) continue; // stima() non guarda mai il prezzo visto proprio lì
    r.push({ id, vero: L.alKg(p), ora: L.alKg(s), prima: L.alKg(x) * PRIMA[n], s: s.scarto, soli: !s.visti });
  }
  const e = k => r.map(y => Math.abs(y[k] / y.vero - 1)), dentro = r.filter(y => Math.abs(Math.log(y.ora / y.vero)) <= 1.28 * y.s).length / r.length;
  console.log(`${n}: ${r.length} prodotti, errore mediano ${pc(mediana(e('ora')))}${n === 'conad' ? '' : ` (prima ${pc(mediana(e('prima')))})`}, entro la forbice ${pc(dentro)}, somma ${pc(r.reduce((t, y) => t + y.ora, 0) / r.reduce((t, y) => t + y.vero, 0) - 1)}${n === 'conad' ? '' : ` (prima ${pc(r.reduce((t, y) => t + y.prima, 0) / r.reduce((t, y) => t + y.vero, 0) - 1)})`}`);
  console.log('  più lontani: ' + r.sort((a, b) => Math.abs(Math.log(b.ora / b.vero)) - Math.abs(Math.log(a.ora / a.vero))).slice(0, 8).map(y => `${y.id} ${(y.ora / y.vero).toFixed(2)}${y.soli ? '*' : ''}`).join(', '));
}
