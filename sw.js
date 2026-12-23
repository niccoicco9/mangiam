/* Tiene una copia dell'app sul telefono, così si apre anche senza rete.
   Le quattro righe qui sotto le scrive strumenti/prepara.js: non modificarle a mano. */
const VERSIONE = "32d74acdfe";
const FILE = ["./","index.html","stile.css","dati.js","logica.js","piatti.js","icone.js","foto.js","telefono.js","insieme.js","app.js","manifest.webmanifest","font/figtree.woff2","font/gabarito.woff2","icone/icona-180.png","icone/icona-192.png","icone/icona-512.png"];
const VERSIONE_FOTO = "f4d9022d57";
const FOTO = ["foto/carbonara.webp","foto/cavolfiore.webp","foto/cavolfiorecurry.webp","foto/cecispinaci.webp","foto/chili.webp","foto/chilifagioli.webp","foto/couscousceci.webp","foto/cremazucca.webp","foto/dahl.webp","foto/farinata.webp","foto/farrofeta.webp","foto/frittata.webp","foto/frittataspinaci.webp","foto/gamberiwok.webp","foto/gnocchisorr.webp","foto/gnocchizucca.webp","foto/insceci.webp","foto/insfagioli.webp","foto/insfinocchi.webp","foto/lenticchie.webp","foto/lonzafunghi.webp","foto/merluzzo.webp","foto/minestraquinoa.webp","foto/minestrone.webp","foto/norcina.webp","foto/orecchiette.webp","foto/pastaceci.webp","foto/patatespinaci.webp","foto/patatetonno.webp","foto/pennebroccoli.webp","foto/pennepomodorini.webp","foto/pestopatate.webp","foto/piadinaceci.webp","foto/piadinacrudo.webp","foto/polentaborlotti.webp","foto/polentafunghi.webp","foto/polentalenticchie.webp","foto/polentasals.webp","foto/pollobroccoli.webp","foto/pollocacciatora.webp","foto/pollocurry.webp","foto/pollolimone.webp","foto/polpette.webp","foto/pomodoro.webp","foto/quinoabroccoli.webp","foto/quinoazucca.webp","foto/ragulenticchie.webp","foto/ribollita.webp","foto/risilimone.webp","foto/risolenticchie.webp","foto/risoporri.webp","foto/risoradicchio.webp","foto/risouova.webp","foto/risozucca.webp","foto/salmonefinocchi.webp","foto/salmonequinoa.webp","foto/shakshuka.webp","foto/stufatoceci.webp","foto/tegliafinocchi.webp","foto/tofucurry.webp","foto/tofuwok.webp","foto/tonnolimone.webp","foto/vellutata.webp","foto/verzariso.webp","foto/zuccacannellini.webp","foto/zuccafeta.webp","foto/zuppaporri.webp"];
const APP = 'mangiam-' + VERSIONE, ALBUM = 'mangiam-foto-' + VERSIONE_FOTO;

self.addEventListener('install', e => e.waitUntil(
  caches.open(APP).then(c => c.addAll(FILE.map(f => new Request(f, { cache: 'reload' }))))
));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith('mangiam-') && n !== APP && n !== ALBUM) await caches.delete(n);
  await clients.claim();
})()));

/* Le foto pesano 5 MB e cambiano di rado: stanno a parte, così un aggiornamento dell'app non le riscarica
   e una foto che non arriva non blocca l'installazione. Quelle mancanti si riprovano a ogni apertura. */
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
