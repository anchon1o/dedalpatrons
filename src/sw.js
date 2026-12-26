/* Dedal sen conexión: a páxina, primeiro da rede; o resto, do gardado */
const C = 'dedal-2', BASE = ['./', 'icon.png', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(BASE))) });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('dedal-') && x != C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const r = e.request; if (r.method != 'GET') return; const u = new URL(r.url), font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname); if (u.origin != location.origin && !font) return;
  const keep = (k, x) => { if (x.ok || x.type == 'opaque') { const y = x.clone(); e.waitUntil(caches.open(C).then(c => c.put(k, y))) } return x };
  if (r.mode == 'navigate') return e.respondWith(fetch(r).then(x => keep('./', x)).catch(() => caches.match('./')));
  e.respondWith(caches.match(r).then(h => h || fetch(r).then(x => keep(r, x)))) });
