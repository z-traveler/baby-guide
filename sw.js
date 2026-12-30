const CACHE_NAME = 'baby-guide-v23';
const CORE_ASSETS = [
  './',
  './index.html',
  './img/care-guide.jpg',
  './daily.js?v=20',
  './daily.css?v=23',
  './ask.js?v=3',
  './data-months.js',
  './data-modules.js',
  './data-feeding.js?v=6',
  './data-diagrams.js',
  './data-growth.js?v=9',
  './manifest.json',
  './img/manman.png',
  './img/med-temp-u3.jpg',
  './img/med-breath.jpg',
  './img/med-lethargy.jpg',
  './img/med-dehydration.jpg',
  './img/med-head-fall.jpg',
  './img/med-seizure.jpg',
  './img/med-purpura.jpg',
  './img/med-vomit-stool.jpg',
  './img/med-choke-u1.jpg',
  './img/med-choke-1p.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k.startsWith('baby-guide-') && k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET'||new URL(event.request.url).origin!==self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then(res => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request).then(cached => cached || caches.match('./index.html').then(r => r || caches.match('./'))))
  );
});
