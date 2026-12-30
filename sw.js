// Internet primeiro, cópia do aparelho depois: com conexão você sempre abre a versão
// mais nova do site; sem conexão, a última que abriu.
const CACHE = 'rota-2027';
const BASE = ['./', 'index.html', 'estilo.css', 'app.js', 'nuvem.js', 'firebase-config.js', 'vendor/firebase.js',
  'manifest.webmanifest', 'fontes/vt323-latin-400-normal.woff2', 'fontes/press-start-2p-latin-400-normal.woff2', 'icones/icone-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const r = await fetch(e.request.url, {cache: 'no-cache'});
      if (r.ok) cache.put(e.request.url, r.clone());
      return r;
    } catch {
      return (await cache.match(e.request.url, {ignoreSearch: true})) || (e.request.mode === 'navigate' && await cache.match('./')) || Response.error();
    }
  })());
});
