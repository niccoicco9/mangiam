/* Tiene una copia dell'app sul telefono, così si apre anche senza rete.
   Le due righe qui sotto le scrive strumenti/prepara.js: non modificarle a mano. */
const VERSIONE = '3052bd82c1';
const FILE = ["./","index.html","stile.css","dati.js","logica.js","piatti.js","telefono.js","app.js","manifest.webmanifest","font/figtree.woff2","font/gabarito.woff2","icone/icona-180.png","icone/icona-192.png","icone/icona-512.png"];

self.addEventListener('install', e => e.waitUntil(
  caches.open('mangiam-' + VERSIONE).then(c => c.addAll(FILE.map(f => new Request(f, { cache: 'reload' }))))
));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith('mangiam-') && n !== 'mangiam-' + VERSIONE) await caches.delete(n);
  await clients.claim();
})()));
self.addEventListener('message', e => { if (e.data === 'attiva') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open('mangiam-' + VERSIONE);
    return await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true }) || fetch(e.request);
  })());
});
