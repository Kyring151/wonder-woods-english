// 轻量 Service Worker：仅在 HTTPS / localhost 生效，用于 GitHub Pages 离线加速
const CACHE_NAME = 'wonder-woods-v3';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './data/art-library.js',
  './data/art-library-nature.js',
  './data/art-library-extra.js',
  './data/lessons/fruits.js',
  './data/lessons/animals.js',
  './data/lessons/colors.js',
  './data/lessons/vehicles.js',
  './data/lessons/body-actions.js',
  './data/lessons/food-life.js',
  './js/storage.js',
  './js/sfx.js',
  './js/avatar-renderer.js',
  './js/speech-engine.js',
  './js/free-chat.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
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
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request).catch(() => cached);
    })
  );
});
