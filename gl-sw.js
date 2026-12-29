// Бездна: service worker. Сеть в приоритете (чтобы всегда была свежая версия), кэш — на случай офлайна.
const CACHE = 'gl-v6';
const HEAVY = /\.(glb|bin|webp|png|jpg|jpeg)$/i;   // тяжёлые файлы (модели, картинки): из кэша сразу, обновление в фоне
const CORE = ['./gl-manifest.json', './gl-icon-192.png?v=2', './gl-icon-512.png?v=2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (!r.headers.has('range') && ((u.origin === location.origin && /\/assets\//.test(u.pathname) && HEAVY.test(u.pathname)) || (u.hostname === 'cdn.jsdelivr.net' && /\/three@/.test(u.pathname)))) {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(r);
      const net = fetch(r).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone()).catch(() => {}); return res; }).catch(() => null);
      if (hit) { e.waitUntil(net); return hit; }
      return (await net) || Response.error();
    }));
    return;
  }
  if (u.origin !== location.origin) return;
  if (/music_/.test(u.pathname)) return;                    // музыку (Range-запросы) отдаёт сеть напрямую                 // шрифты, Firebase и т.п. — мимо кэша
  if (!/grandline-game\.html$|index\.html$|\/$|gl-|\/assets\//.test(u.pathname) && !(r.mode === 'navigate' && /grandline/.test(u.pathname))) return;
  e.respondWith(
    fetch(r).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
      return res;
    }).catch(() => caches.match(r).then(m => m || caches.match('./index.html')))
  );
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow('./index.html');
  }));
});
