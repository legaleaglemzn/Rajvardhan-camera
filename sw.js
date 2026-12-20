const CACHE_NAME = 'rajvardhan-cam-v13';
const ASSETS = [
  '/Rajvardhan-camera/',
  '/Rajvardhan-camera/index.html',
  '/Rajvardhan-camera/manifest.json',
  '/Rajvardhan-camera/icon-192.png',
  '/Rajvardhan-camera/icon-512.png'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).catch(() => {})
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const req = event.request;
  // Always fetch fresh HTML/manifest from network with no-store when online
  if (req.mode === 'navigate' || req.url.endsWith('.html') || req.url.endsWith('manifest.json')) {
    event.respondWith(
      fetch(req, { cache: 'no-store' }).catch(() => caches.match(req))
    );
    return;
  }
  event.respondWith(
    fetch(req).catch(() => caches.match(req))
  );
});
