// Service worker for Ale Rally: makes the game playable offline.
// Bump CACHE when you change any file, so tablets download the new version.
// The 3D version (../webgl/) lives on the same site and has its own saved copy: PREFIX tells the two apart.
const PREFIX = 'ale-rally-canvas-';
const CACHE = PREFIX + 'v29';
const cached = (req, opt) => caches.open(CACHE).then((c) => c.match(req, opt));
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];

// Pre-cache the app shell on install
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

// Remove caches from older versions
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: serve from cache, refresh in the background
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.open(CACHE).then(async (c) => {
        const hit = await c.match(req);
        const net = fetch(req).then((res) => { c.put(req, res.clone()); return res; }).catch(() => hit);
        return hit || net;
      })
    );
    return;
  }

  // Pages: network first, so a plain reload always shows the latest version; the cache when offline.
  // Each response is stored under its own address (opening e.g. the manifest must not replace the game page).
  if (req.mode === 'navigate' && url.origin === self.location.origin) {
    event.respondWith(
      fetch(req.url, { cache: 'no-cache' }).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(url.origin + url.pathname, copy)); }
        return res;
      }).catch(() => cached(req, { ignoreSearch: true }).then((hit) => hit || cached('./index.html')))
    );
    return;
  }

  // Other own files: cache first, then network (and store the result)
  if (url.origin === self.location.origin) {
    event.respondWith(
      cached(req, { ignoreSearch: true }).then((hit) =>
        hit || fetch(req).then((res) => {
          if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
          return res;
        }).catch(() => cached('./index.html'))
      )
    );
  }
});
