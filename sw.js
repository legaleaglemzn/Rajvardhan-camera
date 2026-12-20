const CACHE_NAME = 'rajvardhan-cam-v10';
const ASSETS = [
  '/Rajvardhan-camera/',
  '/Rajvardhan-camera/index.html',
  '/Rajvardhan-camera/manifest.json',
  '/Rajvardhan-camera/icon-192.png',
  '/Rajvardhan-camera/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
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
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
