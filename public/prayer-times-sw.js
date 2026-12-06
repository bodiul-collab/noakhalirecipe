/* Scoped Service Worker exclusively for /prayer-times routes */
const CACHE_NAME = 'nk-prayer-times-v1';

const PRAYER_SHELL_ASSETS = [
  '/prayer-times',
  '/prayer-times/cities',
  '/prayer-times/manifest.webmanifest',
  '/prayer-times/icon.svg',
  '/prayer-times/pwa-192x192.png',
  '/prayer-times/pwa-512x512.png',
];

function isPrayerScopeRequest(url) {
  if (url.origin !== self.location.origin) return false;
  return (
    url.pathname === '/prayer-times' ||
    url.pathname.startsWith('/prayer-times/')
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRAYER_SHELL_ASSETS).catch(() => undefined))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith('nk-prayer-times-') && k !== CACHE_NAME)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Never intercept or cache /, /recipes/*, /watch-and-cook, /directory, /sitemap.xml, or /api/*
  if (!isPrayerScopeRequest(url)) {
    return;
  }

  // Network-first with scoped cache fallback ONLY for /prayer-times* requests
  event.respondWith(
    fetch(request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.ok) {
          const copy = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return networkResponse;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        if (cached) return cached;
        const fallback = await caches.match('/prayer-times');
        return fallback || Response.error();
      })
  );
});
