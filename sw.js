const CACHE_NAME = 'money-monitor-v2.1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './images/logo.png',
  './frontend/HTML/home.html',
  './frontend/HTML/signUp.html',
  './frontend/CSS/home.css',
  './frontend/CSS/signIn.css',
  './frontend/CSS/signUp.css',
  './frontend/Javascript/config.js',
  './frontend/Javascript/home.js',
  './frontend/Javascript/signIn.js',
  './frontend/Javascript/signUp.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});
