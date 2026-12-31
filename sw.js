// Service worker for Ale Rally 3D: makes the game playable offline.
// Bump the number in VERSION (x.y.z, the rule is in README.md) when you change any file, and the "v." in index.html with it.
// Any different number counts as a new version: the numbers are never compared.
// PREFIX tells these copies from those of other pages of the same site.
const PREFIX = 'ale-rally-webgl-';
const VERSION = '4.3.0';
const CACHE = PREFIX + 'v' + VERSION;
// The same names as RALLY.TRACKS and RALLY.VEHICLES in index.html: without them here the game would not start offline
const TRACKS = ['faroe', 'bosco', 'canyon', 'montagna', 'islanda', 'olanda', 'parigi'];
const VEHICLES = ['rally', 'jeep', 'pickup', 'suv'];
const ASSETS = [
  './',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png',
  ...TRACKS.map((f) => `./percorsi/${f}.js?v=${VERSION}`),
  ...VEHICLES.map((f) => `./veicoli/${f}.js?v=${VERSION}`)
];
const FONT = 'https://fonts.googleapis.com/css2?family=Russo+One&display=swap';
// Of a script only the copy of the version asked for is good: a new page must never run with the tracks and vehicles of an old one
const cached = (req) => { const url = new URL(req.url || req, self.location); return caches.open(CACHE).then((c) => c.match(req, { ignoreSearch: url.origin === self.location.origin && !url.pathname.endsWith('.js'), ignoreVary: true })); };
const keep = (req, res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; };

// The lettering comes from Google: save it too, so the first game without a connection already has it.
// If it can't be reached the game is saved all the same, and uses the tablet's own lettering.
async function saveFont(c) {
  try {
    const res = await fetch(FONT), css = await res.clone().text();
    if (!res.ok) return;
    await c.put(FONT, res);
    await Promise.all([...css.matchAll(/url\((https:[^)]+)\)/g)].map((m) => c.add(m[1])));
  } catch (e) {}
}

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then(async (c) => {
    await c.addAll(ASSETS.map((a) => new Request(a, { cache: 'reload' })));
    await saveFont(c);
  }).then(() => self.skipWaiting()));
});

// Remove this game's older copies, and those of the original game, which was on this site up to v.15
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && (k.startsWith(PREFIX) || k.startsWith('ale-rally-canvas-'))).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url), own = url.origin === self.location.origin;
  // The limits on the playing time always come from the network, so changing them doesn't need a new version; the page keeps the last ones itself
  if (own && url.pathname.endsWith('/tempo.json')) return;

  // The page: from the network, so opening the game always shows the latest version; the saved one when there
  // is no connection, or when it hasn't answered within 4 seconds. The new page is not saved here: the saved one has to stay
  // together with its own tracks and vehicles, and a new version is saved all at once when it is installed.
  // With ?salvata, that the page adds when some of its files didn't arrive, the saved copy comes first
  if (own && req.mode === 'navigate') {
    if (url.searchParams.has('salvata')) { event.respondWith(cached('./').then((hit) => hit || fetch(req.url))); return; }
    const net = fetch(req.url, { cache: 'no-cache' });
    const late = new Promise((_, no) => setTimeout(no, 4000));
    event.respondWith(Promise.race([net, late]).catch(async () => (await cached(req)) || (await cached('./')) || net));
    event.waitUntil(net.catch(() => {}));
    return;
  }

  // Icons, manifest and lettering: the saved copy first, then the network
  if (own || url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(cached(req).then((hit) => hit || fetch(req).then((res) => keep(req, res))));
  }
});
