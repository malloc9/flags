// Saves the whole app for offline use. Files download in parallel: one at a time, the ~200 flags
// take over half a minute on a real network, and offline use only works once all are saved.
const FILES = self.__WB_MANIFEST;
const URLS = [...new Set(FILES.map(({ url }) => url))]; // addAll rejects duplicates

// All GitHub Pages projects of an account share cache storage, so only touch caches named like these.
const PREFIX = 'zaszlokviz-';
const OLD_WORKBOX_CACHE = `workbox-precache-v2-${self.registration.scope}`;

const version = [...JSON.stringify(FILES)].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) >>> 0, 7);
const CACHE = PREFIX + version.toString(36);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(URLS.map((url) => new Request(url, { cache: 'no-cache' })))),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) => Promise.all(
      names
        .filter((name) => (name.startsWith(PREFIX) && name !== CACHE) || name === OLD_WORKBOX_CACHE)
        .map((name) => caches.delete(name)),
    )),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.open(CACHE)
      .then((cache) => cache.match(request.mode === 'navigate' ? 'index.html' : request))
      .then((saved) => saved ?? fetch(request)),
  );
});
