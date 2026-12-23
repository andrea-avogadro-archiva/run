// The game used to live at this address, with a service worker that saved it for playing offline.
// Now each version has its own folder and its own worker (canvas/sw.js, webgl/sw.js). Tablets that opened the old
// address still have the old worker: this one takes its place, deletes the old copy and removes itself.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('sterrato-')).map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
  );
});
