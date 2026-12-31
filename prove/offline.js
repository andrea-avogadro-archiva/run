// Checks that the game saved on the tablet is complete, and that a page never runs with the tracks or the vehicles of another version.
// It works on a copy of the game in a temporary folder, where it publishes a second, made-up version.
// Usage: node prove/offline.js [folder of an older version, to start from that one]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), os = require('os'), path = require('path');
const root = path.resolve(__dirname, '..'), dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rally-')), from = process.argv[2] && path.resolve(process.argv[2]);
const type = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
let bad = 0, lost = () => false;// lost: which requests get no answer
const ok = (what, got, want) => { const y = JSON.stringify(got) === JSON.stringify(want); if (!y) bad++; console.log((y ? 'ok   ' : 'WRONG') + ' ' + what + (y ? '' : ': ' + JSON.stringify(got) + ' instead of ' + JSON.stringify(want))); };
const publish = (src) => { for (const f of ['index.html', 'sw.js', 'tempo.json', 'manifest.webmanifest', 'icons', 'percorsi', 'veicoli']) if (fs.existsSync(path.join(src, f))) fs.cpSync(path.join(src, f), path.join(dir, f), { recursive: true }); };
const edit = (f, a, b) => { const p = path.join(dir, f), s = fs.readFileSync(p, 'utf8'); if (!s.includes(a)) throw new Error(f + ': ' + a + ' not found'); fs.writeFileSync(p, s.replaceAll(a, b)); };
(async () => {
  const text = fs.readFileSync(path.join(root, 'index.html'), 'utf8'), sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8'), v = text.match(/class="ver">v\.([\d.]+)</)[1];
  const names = (s, re) => s.match(re)[1].match(/\w+/g), files = (d) => fs.readdirSync(path.join(root, d)).filter((f) => f.endsWith('.js')).map((f) => f.slice(0, -3)).sort();
  ok('the same version in index.html and in sw.js', sw.match(/VERSION = '([^']+)'/)[1], v);
  for (const [k, d] of [['TRACKS', 'percorsi'], ['VEHICLES', 'veicoli']]) { const a = names(text, new RegExp(k + ':\\[([^\\]]+)\\]')); ok(k + ': the same names in index.html and in sw.js', names(sw, new RegExp('const ' + k + ' = \\[([^\\]]+)\\]')), a); ok(k + ': a file for each name in ' + d + '/', files(d), [...a].sort()); }

  publish(from || root);
  const server = http.createServer((q, r) => { let f = new URL(q.url, 'http://x').pathname; if (lost(f)) return q.socket.destroy(); if (f.endsWith('/')) f += 'index.html'; const p = path.join(dir, f); if (!p.startsWith(dir) || !fs.existsSync(p)) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', type[path.extname(p)] || 'text/plain'); r.setHeader('cache-control', 'max-age=600'); r.end(fs.readFileSync(p)); });
  await new Promise((d) => server.listen(0, d)); const url = `http://localhost:${server.address().port}/`;
  const browser = await chromium.launch({ args }), ctx = await browser.newContext({ viewport: { width: 590, height: 410 } }); await ctx.route(/googleapis|gstatic/, (r) => r.abort());
  await ctx.addInitScript(() => { window.requestAnimationFrame = () => 0; });// the world is not built: here only the files matter
  // what is running: the version of the page, the name that Holland has in its file, the track chosen, and the address
  const open = async (q = '') => { const p = await ctx.newPage(); await p.goto(url + '?dpr=1' + q).catch(() => {}); await p.waitForFunction(() => window.GIOCO || /Riprova/.test(document.getElementById('go')?.textContent), null, { timeout: 30000, polling: 100 });
    const r = await p.evaluate(() => ({ v: document.querySelector('.ver').textContent.slice(2), name: window.GIOCO ? GIOCO.TRACKS.olanda.name : 'not started', id: window.GIOCO && GIOCO.TID, q: location.search })); return { p, r }; };
  const run = async (q) => { const { p, r } = await open(q); await p.close(); return [r.v, r.name]; };
  const saved = (n) => async (p) => { for (let i = 0; i < 100; i++) { if (await p.evaluate(async (n) => { const k = await caches.keys(), g = await navigator.serviceWorker.getRegistration(); return k.length === 1 && k[0].endsWith('v' + n) && !!navigator.serviceWorker.controller && !g.installing && !g.waiting && g.active.state === 'activated'; }, n)) return; await p.waitForTimeout(200); } throw new Error('version ' + n + ' was not saved'); };
  const v0 = from ? fs.readFileSync(path.join(from, 'index.html'), 'utf8').match(/class="ver">v\.([\d.]+)</)[1] : v;

  { const { p } = await open(); await saved(v0)(p); await p.close(); }
  if (from) { publish(root); const { p, r } = await open(); ok(`from ${v0} to ${v}: the new version at once`, [r.v, r.name], [v, 'Olanda']); await saved(v)(p); await p.close(); }
  lost = () => true;
  for (const t of names(text, /TRACKS:\[([^\]]+)\]/)) { const { p, r } = await open('&pista=' + t); ok('without a connection: ' + t, [r.v, r.id, await p.evaluate(() => Object.keys(GIOCO.VEHS).length)], [v, t, 4]); await p.close(); }

  // a new version, with another name for Holland
  for (const f of ['index.html', 'sw.js']) edit(f, v, '99.0.0'); edit('percorsi/olanda.js', "name:'Olanda'", "name:'Olanda nuovo'");
  ok('a new version is out, no connection: all of the old one', await run(), [v, 'Olanda']);
  lost = (f) => f.endsWith('.js'); { const { p, r } = await open('&pista=islanda'); ok('only the new page arrives, not its files: all of the old one', [r.v, r.name, r.id], [v, 'Olanda', 'islanda']); ok('and the address is clean again', r.q, '?dpr=1&pista=islanda'); await p.close(); }
  lost = () => true; ok('then no connection: still all of the old one', await run(), [v, 'Olanda']);
  lost = (f) => f.endsWith('/sw.js'); ok('the new files arrive while the old copy is still in use: all of the new one', await run(), ['99.0.0', 'Olanda nuovo']);
  lost = () => true; ok('then no connection: all of the old one', await run(), [v, 'Olanda']);
  lost = () => false; { const { p } = await open(); await saved('99.0.0')(p); await p.close(); }
  lost = () => true; ok('the new version is saved, no connection: all of the new one', await run(), ['99.0.0', 'Olanda nuovo']);
  // the first time ever, and some files don't arrive
  const c2 = await browser.newContext(); await c2.route(/googleapis|gstatic/, (r) => r.abort()); lost = (f) => f.endsWith('jeep.js'); const p = await c2.newPage(); await p.goto(url); ok('nothing saved and a file is missing: it says so', await p.evaluate(() => [document.getElementById('go').textContent, document.getElementById('go').disabled, !window.GIOCO]), ['Riprova', false, true]);
  lost = () => false; await p.click('#go'); await p.waitForFunction(() => window.GIOCO, null, { timeout: 30000, polling: 100 }); ok('and «Riprova» starts it', true, true);
  await browser.close(); server.close(); fs.rmSync(dir, { recursive: true }); console.log(bad ? bad + ' wrong' : 'all right'); process.exit(bad ? 1 : 0);
})();
