// Service worker do JARVIS: rede primeiro, cache so como rede de seguranca.
// Assim a casca nunca fica presa numa versao velha quando o servidor local responde.
const CACHE = 'jarvis-shell-2026-12-19-legenda4';
const SHELL = ['/', '/index.html', '/manifest.webmanifest',
               '/icons/icon-192.png', '/icons/icon-512.png', '/icons/icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // API (cerebro/voz/config) nunca passa por cache.
  if (url.pathname.startsWith('/api/') || e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.ok && SHELL.includes(url.pathname)) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(url.pathname, copy));
        }
        return res;
      })
      .catch(() => caches.match(url.pathname === '/' ? '/index.html' : url.pathname)
        .then(hit => hit || caches.match('/index.html')))
  );
});
