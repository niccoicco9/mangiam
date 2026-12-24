/* Tiene una copia dell'app sul telefono, così si apre anche senza rete.
   Le quattro righe qui sotto le scrive strumenti/prepara.js: non modificarle a mano. */
const VERSIONE = "25d2ec2a64";
const FILE = ["./","index.html","stile.css","dati.js","logica.js","piatti.js","icone.js","foto.js","telefono.js","insieme.js","nostre.js","timer.js","app.js","manifest.webmanifest","font/figtree.woff2","font/gabarito.woff2","icone/icona-180.png","icone/icona-192.png","icone/icona-512.png"];
const VERSIONE_FOTO = "954b21b64e";
const FOTO = ["foto/aglioolio.webp","foto/bresaola.webp","foto/bruschettecann.webp","foto/cacioepepe.webp","foto/caprese.webp","foto/carbonara2.webp","foto/casparagi.webp","foto/cavolfiore.webp","foto/cavolfiorecurry.webp","foto/cbietole.webp","foto/cbroccoli.webp","foto/cbroccolipad.webp","foto/ccarciofi.webp","foto/ccaroteforno.webp","foto/ccarotelimone.webp","foto/ccavolfiore.webp","foto/ccavolonero.webp","foto/ccetrioli.webp","foto/ccime.webp","foto/cecispinaci.webp","foto/cecispinpom.webp","foto/cfagiolini.webp","foto/cfinocchi.webp","foto/cfinocchigrat.webp","foto/cfunghi.webp","foto/chili.webp","foto/chilifagioli.webp","foto/cinsalata.webp","foto/ciotolasalmone.webp","foto/cmelanzane.webp","foto/cmista.webp","foto/couscousceci.webp","foto/couscoustonno.webp","foto/couscousverdure.webp","foto/cpatate.webp","foto/cpeperoni.webp","foto/cpiselli.webp","foto/cpomodori.webp","foto/cradicchio.webp","foto/cremazucca.webp","foto/crucola.webp","foto/crudomelone.webp","foto/cspinaci.webp","foto/cuccelletto.webp","foto/cverza.webp","foto/czucca.webp","foto/czucchine.webp","foto/dahl.webp","foto/fagiolinipatate.webp","foto/fagiolitonno.webp","foto/farinata.webp","foto/farrofeta.webp","foto/frittata2.webp","foto/frittataspinaci.webp","foto/frittatazucchine2.webp","foto/gamberiwok.webp","foto/gazpacho.webp","foto/gnocchipesto.webp","foto/gnocchisorr.webp","foto/gnocchizucca.webp","foto/greca.webp","foto/insalatariso.webp","foto/insceci.webp","foto/insfagioli.webp","foto/insfinocchi.webp","foto/lenticchie.webp","foto/lonzafunghi.webp","foto/lonzapizzaiola.webp","foto/melanzanepizz.webp","foto/merluzzo2.webp","foto/merluzzopiselli.webp","foto/minestraquinoa.webp","foto/minestrone.webp","foto/noodlesgamberi.webp","foto/noodlestofu.webp","foto/norcina.webp","foto/norma.webp","foto/orecchiette.webp","foto/panzanella.webp","foto/pastaceci2.webp","foto/pastafredda.webp","foto/patatespinaci.webp","foto/patatetonno.webp","foto/pennebroccoli.webp","foto/pennepomodorini.webp","foto/pennericotta.webp","foto/pennesalmone.webp","foto/pennetonno2.webp","foto/peperonata.webp","foto/pestopatate.webp","foto/piadinaceci.webp","foto/piadinacrudo.webp","foto/piadinamex.webp","foto/polentaborlotti.webp","foto/polentafunghi.webp","foto/polentalenticchie.webp","foto/polentasals.webp","foto/pollobroccoli.webp","foto/pollocacciatora.webp","foto/pollocurry.webp","foto/pollolimone.webp","foto/pollozucchine.webp","foto/polpette.webp","foto/pomodoro.webp","foto/pomodorocrudo.webp","foto/quinoabroccoli.webp","foto/quinoamais.webp","foto/quinoazucca.webp","foto/ragulenticchie.webp","foto/ravioliburro.webp","foto/ribollita.webp","foto/risilimone.webp","foto/risolenticchie.webp","foto/risoporri.webp","foto/risoradicchio.webp","foto/risouova.webp","foto/risozucca.webp","foto/salmonefagiolini.webp","foto/salmonefinocchi.webp","foto/salmonequinoa.webp","foto/shakshuka.webp","foto/straccetti2.webp","foto/stufatoceci.webp","foto/tegliafinocchi.webp","foto/tofucurry.webp","foto/tofuwok.webp","foto/tonnolimone.webp","foto/uovafunghi.webp","foto/vellutata.webp","foto/verzariso2.webp","foto/zuccacannellini.webp","foto/zuccafeta.webp","foto/zucchinegamberi.webp","foto/zuppaporri.webp"];
const APP = 'mangiam-' + VERSIONE, ALBUM = 'mangiam-foto-' + VERSIONE_FOTO;

self.addEventListener('install', e => e.waitUntil(
  caches.open(APP).then(c => c.addAll(FILE.map(f => new Request(f, { cache: 'reload' }))))
));
self.addEventListener('activate', e => e.waitUntil((async () => {
  await trasloca();
  for (const n of await caches.keys()) if (n.startsWith('mangiam-') && n !== APP && n !== ALBUM) await caches.delete(n);
  await clients.claim();
})()));

/* Le foto pesano 8 MB e cambiano di rado: stanno a parte, così un aggiornamento dell'app non le riscarica
   e una foto che non arriva non blocca l'installazione. Quelle mancanti si riprovano a ogni apertura.
   Quando se ne aggiungono, quelle già sul telefono passano nell'album nuovo: per cambiarne una serve un nome nuovo. */
async function trasloca() {
  const nuovo = await caches.open(ALBUM), servono = new Set(FOTO.map(f => new URL(f, registration.scope).href));
  for (const n of await caches.keys()) if (n.startsWith('mangiam-foto-') && n !== ALBUM) {
    const vecchio = await caches.open(n);
    for (const r of await vecchio.keys()) if (servono.has(r.url)) try { await nuovo.put(r, await vecchio.match(r)); } catch { return; }
  }
}
async function album() {
  const c = await caches.open(ALBUM), ho = new Set((await c.keys()).map(r => r.url));
  const mancano = FOTO.filter(f => !ho.has(new URL(f, registration.scope).href));
  const uno = async () => { for (let f; f = mancano.shift();) await c.add(new Request(f, { cache: 'no-cache' })).catch(() => { }); };
  await Promise.all([uno(), uno(), uno()]);
}
self.addEventListener('message', e => {
  if (e.data === 'attiva') self.skipWaiting();
  if (e.data === 'foto') e.waitUntil(album());
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    if (u.pathname.includes('/foto/')) {
      const c = await caches.open(ALBUM), pronta = await c.match(e.request, { ignoreSearch: true });
      if (pronta) return pronta;
      const r = await fetch(e.request);
      if (r.status === 200) e.waitUntil(c.put(e.request, r.clone()).catch(() => { }));
      return r;
    }
    const c = await caches.open(APP);
    return await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true }) || fetch(e.request);
  })());
});
