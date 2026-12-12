const CACHE_NAME = 'wedding-session-v1';
const ASSETS = [
  '/wedding-system/',
  '/wedding-system/index.html',
  '/wedding-system/manifest.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
