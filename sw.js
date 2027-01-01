const CACHE_NAME = 'tps3r-v2';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './Biru%20Melingkar%20Sederhana%20Ikon%20Minimalis%20Merek%20Air%20Minum%20Logo_20260928_174653_0000.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
