const CACHE_NAME = 'dunia-laut-v1';
const urlsToCache = [
  './',
  './homepage_dunia_mainan_laut.html',
  './cerita_laut_bersama.html',
  './cilukba_laut.html',
  './kelompokkan_laut.html',
  './musik_laut.html',
  './petualangan_garis_laut.html',
  './puzzle_laut.html',
  './manifest.json',
  'https://cdn.tailwindcss.com',
  'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&display=swap'
];

// Install event: cache files
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Caching app shell');
        // Cache HTML files and manifest
        return cache.addAll([
          './',
          './homepage_dunia_mainan_laut.html',
          './cerita_laut_bersama.html',
          './cilukba_laut.html',
          './kelompokkan_laut.html',
          './musik_laut.html',
          './petualangan_garis_laut.html',
          './puzzle_laut.html',
          './manifest.json'
        ]).catch(() => {
          console.log('Some assets failed to cache, app will work in limited offline mode');
        });
      })
  );
  self.skipWaiting();
});

// Activate event: clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event: serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  // Skip cross-origin requests
  if (!event.request.url.startsWith(self.location.origin) && 
      !event.request.url.includes('cdn.tailwindcss.com') &&
      !event.request.url.includes('fonts.googleapis.com')) {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response;
        }
        return fetch(event.request).then((response) => {
          // Don't cache non-successful responses
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          // Clone the response
          const responseToCache = response.clone();
          caches.open(CACHE_NAME)
            .then((cache) => {
              cache.put(event.request, responseToCache);
            });
          return response;
        });
      })
      .catch(() => {
        // Return offline page or fallback
        return caches.match('./homepage_dunia_mainan_laut.html');
      })
  );
});
