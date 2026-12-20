const CACHE_NAME = 'faruk-operations-portfolio-v27';
const CORE_ASSETS = ['/', '/index.html', '/css/style.css', '/css/resume.css', '/js/main.js', '/js/components.js', '/components/header.html', '/components/navigation.html', '/components/footer.html', '/manifest.json', '/assets/favicon.svg', '/assets/logo.svg', '/resume.html', '/profile.html', '/expertise.html', '/experience.html', '/education.html', '/skills.html', '/career.html', '/contact.html', '/online.html', '/assets/logo.svg', '/assets/Faruk%20Islam.png'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => caches.match(event.request).then(cached => cached || caches.match('/')))
  );
});
