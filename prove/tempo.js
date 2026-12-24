// Checks the limits on the playing time (webgl/tempo.json): how long can be driven, when it can be played again, and that changing the file is enough.
// The clock of the page is moved by hand, so hours go by in a few seconds.
// Usage: node prove/tempo.js     (needs Playwright)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const root = path.resolve(__dirname, '../webgl'), args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const KEY = 'sterrato-webgl-giocato', type = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
let bad = 0;
const ok = (what, got, want) => { const good = want instanceof RegExp ? want.test(got) : got === want; if (!good) bad++; console.log(good ? 'ok  ' : 'BAD ', what, good ? '' : `: ${JSON.stringify(got)} instead of ${want}`); };
const L = (hour, day, on = true) => JSON.stringify({ attivo: on, minutiOgniOra: hour, minutiAlGiorno: day });

async function ready(p) { for (let i = 0; i < 400; i++) { await p.clock.runFor(50); if (await p.evaluate(() => window.GIOCO && GIOCO.state === 'menu' && !document.getElementById('go').disabled)) break; await new Promise((r) => setTimeout(r, 50)); } await p.clock.runFor(400); }
const text = (p, id) => p.evaluate((i) => { const e = document.getElementById(i); return e.getClientRects().length ? e.textContent : ''; }, id), click = (p, id) => p.evaluate((i) => document.getElementById(i).click(), id);
const total = (p) => p.evaluate((k) => Math.round(Object.values(JSON.parse(localStorage.getItem(k))).reduce((a, b) => a + b, 0)), KEY);
// the clock jumps ahead without drawing every frame in between
const jump = async (p, min) => { await p.clock.fastForward(min * 6e4); await p.clock.runFor(600); };
const at = '2026-03-10T15:00:00+01:00';

// One tablet with its own server, so the cases can run side by side. limits: what the server gives as tempo.json; null = it can't be reached
async function run(browser, test) {
  let limits = fs.readFileSync(path.join(root, 'tempo.json'), 'utf8');
  const server = http.createServer((q, r) => { let f = decodeURIComponent(new URL(q.url, 'http://x').pathname); if (f.endsWith('/')) f += 'index.html';
    if (f === '/tempo.json') { if (limits === null) return q.socket.destroy(); r.setHeader('content-type', type['.json']); return r.end(limits); }
    const p = path.join(root, f); if (!p.startsWith(root) || !fs.existsSync(p)) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', type[path.extname(p)] || 'text/plain'); r.end(fs.readFileSync(p)); });
  await new Promise((r) => server.listen(0, r)); const url = `http://localhost:${server.address().port}/?dpr=1&pista=faroe`;

  // A tablet at a given time; played = [[minutes ago, minutes driven], ...], one bucket for each minute
  async function open(at, played = [], o = {}) {
    const ctx = await browser.newContext({ viewport: { width: 320, height: 240 }, timezoneId: 'Europe/Rome', serviceWorkers: o.sw ? 'allow' : 'block' }), p = await ctx.newPage(), t = new Date(at), use = {};
    for (const [ago, n] of played) for (let i = 0; i < n; i++) use[Math.floor(t / 6e4) - ago + i] = 60;
    p.on('pageerror', (e) => { bad++; console.log('BAD  error in the page:', e.message); });
    await p.clock.install({ time: t }); await p.addInitScript(([k, v]) => { if (!localStorage.getItem(k)) localStorage.setItem(k, v); }, [KEY, JSON.stringify(use)]);
    await p.addInitScript(() => { for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) WebGL2RenderingContext.prototype[k] = () => {}; });// nothing is looked at here, and drawing takes most of the time
    await p.goto(url); await ready(p); return p;
  }
  try { await test({ open, set limits(v) { limits = v; } }); } catch (e) { bad++; console.log('BAD  a case did not finish:', e.message); }
  server.close();
}

const CASES = [
  async (T, p) => {
    p = await T.open(at);
    ok('nothing driven yet', await text(p, 'leftT'), 'Puoi giocare ancora 20 minuti, poi una pausa. Oggi ne restano 60.');
    await click(p, 'go'); await p.clock.runFor(8000); ok('driving is counted, countdown included', (await total(p)) >= 5, true);
    await click(p, 'pz'); await p.clock.runFor(500); const n = await total(p); await p.clock.runFor(20000); ok('the pause is not', await total(p), n); ok('about 8 seconds', n >= 7 && n <= 9, true); await p.context().close();
  },
  async (T, p) => {
    p = await T.open(at, [[25, 15]]); ok('5 minutes left in this hour', await text(p, 'leftT'), /^Puoi giocare ancora 5 minuti, .* ne restano 45/); await p.context().close();
  },
  async (T, p) => {
    p = await T.open(at, [[19, 19]]); await click(p, 'go'); await p.clock.runFor(45000); ok('still driving after 45 seconds', await p.evaluate(() => GIOCO.state), 'run'); await p.clock.runFor(18000);
    ok('stopped after the 20th minute', await text(p, 'tpH'), 'PAUSA!'); ok('time to play again, an hour after the first minute', await text(p, 'tpV'), '15:42'); ok('20 minutes driven', await text(p, 'tpN'), /20 minuti/); const lap = await p.evaluate(() => GIOCO.lapT);
    await p.keyboard.press('KeyP'); await p.clock.runFor(500); ok('the P key does not go round it', await text(p, 'tpH'), 'PAUSA!');
    await jump(p, 30); ok('still closed at 15:31', await text(p, 'tpH'), 'PAUSA!');
    await jump(p, 11); ok('open again at 15:42, with the race that was waiting', await text(p, 'go'), 'Continua'); await click(p, 'go'); await p.clock.runFor(1000); ok('the lap goes on', await p.evaluate((l) => GIOCO.state === 'run' && GIOCO.lapT > l && GIOCO.lapT < l + 3, lap), true); await p.context().close();
  },
  async (T, p) => {
    p = await T.open(at, [[21, 20]]); await click(p, 'go'); await p.clock.runFor(500); ok('closed also after opening the game again', await text(p, 'tpH'), 'PAUSA!');
    await click(p, 'tpX'); await p.clock.runFor(500); ok('the first screen says when', await text(p, 'leftT'), 'Tempo di pausa: si gioca di nuovo alle 15:40.');
    T.limits = L(30, 60); await click(p, 'go'); await p.clock.runFor(62000); await new Promise((r) => setTimeout(r, 300)); await p.clock.runFor(600); ok('more time in the file opens a game already closed', await text(p, 'go'), 'Partenza'); ok('and is shown', await text(p, 'leftT'), /ancora 10 minuti/);
    T.limits = null; await p.reload(); await ready(p); ok('without a connection the last limits hold', await text(p, 'leftT'), /ancora (9|10) minuti/); await p.context().close();
  },
  async (T, p) => {
    T.limits = L(20, 60); p = await T.open(at, [[300, 20], [200, 20], [100, 20]]); await click(p, 'go'); await p.clock.runFor(500); ok('an hour driven today', await text(p, 'tpH'), 'A DOMANI!'); await jump(p, 8 * 60); ok('closed until the evening', await text(p, 'tpH'), 'A DOMANI!'); await jump(p, 61); ok('open after midnight', await text(p, 'go'), 'Partenza'); await p.context().close();
  },
  async (T, p) => {
    p = await T.open('2026-03-10T08:00:00+01:00', [[700, 60]]); ok('yesterday does not count', await text(p, 'leftT'), /ancora 20 minuti.* restano 60/); await p.context().close();
  },
  async (T, p) => {
    p = await T.open(at, [[15, 14]]); await click(p, 'go'); await p.clock.runFor(61500); ok('warning at 5 minutes', await text(p, 'warn'), 'Ancora 5 minuti'); await p.clock.runFor(5000); ok('and it goes away', await text(p, 'warn'), ''); await p.context().close();
  },
  async (T, p) => {
    T.limits = L(20, 60, false); p = await T.open(at, [[70, 60]]); ok('turned off: nothing shown', await text(p, 'leftT'), ''); await click(p, 'go'); await p.clock.runFor(1000); ok('turned off: it can be played', await text(p, 'tpH'), ''); await p.context().close();
  },
  async (T, p) => {
    T.limits = L(0, 60); p = await T.open(at); await click(p, 'go'); await p.clock.runFor(500); ok('limit 0: never', await text(p, 'tpM'), 'Adesso non si può giocare'); await p.context().close();
  },
  async (T, p) => {
    T.limits = '{ broken'; p = await T.open(at); ok('a file with a mistake: the usual limits', await text(p, 'leftT'), /ancora 20 minuti.* restano 60/); await p.context().close();
  },
  async (T, p) => {
    // more players: the ranking waits behind the screen too
    T.limits = L(20, 60); p = await T.open(at, [[19, 19]]); await p.evaluate(() => { document.querySelector('[data-pm=multi]').click(); [...document.querySelectorAll('#names .name')].slice(0, 2).forEach((e, i) => { e.value = 'AB'[i]; e.dispatchEvent(new Event('input')); }); }); await click(p, 'go'); await p.clock.runFor(4500);
    await p.evaluate(() => GIOCO.put(GIOCO.TR.N - 3, 30)); await p.clock.runFor(4000); ok('first turn over', await text(p, 'next'), 'Tocca a B');
    await p.evaluate((k) => { const u = JSON.parse(localStorage.getItem(k)), m = Math.floor(Date.now() / 6e4); u[m] = 60; localStorage.setItem(k, JSON.stringify(u)); }, KEY); await p.evaluate(() => dispatchEvent(new Event('pagehide'))); await click(p, 'next'); await p.clock.runFor(500); ok('time up between two turns', await text(p, 'tpH'), 'PAUSA!'); await jump(p, 45); ok('then the ranking comes back', await text(p, 'next'), 'Tocca a B'); await p.context().close();
  },
  async (T, p) => {
    // the saved copy of the game (service worker) must not keep the old limits
    p = await T.open(at, [], { sw: true }); await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await ready(p); ok('the worker is at work', await p.evaluate(() => !!navigator.serviceWorker.controller), true); T.limits = L(7, 60); await p.reload(); await ready(p); await new Promise((r) => setTimeout(r, 300)); await p.clock.runFor(600); ok('new limits also with the saved copy', await text(p, 'leftT'), /ancora 7 minuti/); await p.context().close();
  },
];
(async () => {
  const browser = await chromium.launch({ args }), left = CASES.slice(); await Promise.all(Array.from({ length: Math.max(2, os.cpus().length) }, async () => { while (left.length) await run(browser, left.shift()); }));
  await browser.close(); console.log(bad ? bad + ' wrong' : 'all right'); process.exit(bad ? 1 : 0);
})();
