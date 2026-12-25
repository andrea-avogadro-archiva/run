// Checks the limits on the playing time (tempo.json): how long can be driven, when it can be played again, and that changing the file is enough.
// The clock of the page is moved by hand, so hours go by in a few seconds.
// Usage: node prove/tempo.js     (needs Playwright)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const root = path.resolve(__dirname, '..'), args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const KEY = 'sterrato-webgl-giocato', type = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
let bad = 0;
const ok = (what, got, want) => { const good = want instanceof RegExp ? want.test(got) : got === want; if (!good) bad++; console.log(good ? 'ok  ' : 'BAD ', what, good ? '' : `: ${JSON.stringify(got)} instead of ${want}`); };
const L = (hour, day, on = true) => JSON.stringify({ attivo: on, minutiOgniOra: hour, minutiAlGiorno: day });

async function ready(p) { for (let i = 0; i < 400; i++) { await p.clock.runFor(50); if (await p.evaluate(() => window.GIOCO && GIOCO.state === 'menu' && !document.getElementById('go').disabled)) break; await new Promise((r) => setTimeout(r, 50)); } await p.clock.runFor(400); }
const text = (p, id) => p.evaluate((i) => { const e = document.getElementById(i); return e.getClientRects().length ? e.textContent : ''; }, id), click = (p, id) => p.evaluate((i) => document.getElementById(i).click(), id);
const total = (p) => p.evaluate((k) => Math.round(Object.values(JSON.parse(localStorage.getItem(k))).reduce((a, b) => a + b, 0)), KEY);
// the car crosses the finish line
const finish = async (p) => { await p.evaluate(() => GIOCO.put(GIOCO.TR.N - 3, 30)); await p.clock.runFor(1500); };
// the clock jumps ahead without drawing every frame in between
const jump = async (p, min) => { await p.clock.fastForward(min * 6e4); await p.clock.runFor(600); };
const at = '2026-03-10T15:00:00+01:00';

// One tablet with its own server, so the cases can run side by side. limits: what the server gives as tempo.json; null = it can't be reached
async function run(browser, test) {
  let limits = L(20, 60);// not those of tempo.json, which can be changed at any time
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
    const real = JSON.parse(fs.readFileSync(path.join(root, 'tempo.json'), 'utf8')); ok('the numbers in tempo.json make sense', typeof real.attivo === 'boolean' && real.minutiOgniOra >= 0 && real.minutiAlGiorno >= 0, true);
    ok('nothing driven yet', await text(p, 'leftT'), 'Puoi giocare ancora 20 minuti, poi una pausa. Oggi ne restano 60.');
    await click(p, 'go'); await p.clock.runFor(8000); ok('driving is counted, countdown included', (await total(p)) >= 5, true);
    await click(p, 'pz'); await p.clock.runFor(500); const n = await total(p); await p.clock.runFor(20000); ok('the pause is not', await total(p), n); ok('about 8 seconds', n >= 7 && n <= 9, true); await p.context().close();
  },
  async (T, p) => {
    p = await T.open(at, [[25, 15]]); ok('5 minutes left in this hour', await text(p, 'leftT'), /^Puoi giocare ancora 5 minuti, .* ne restano 45/); await p.context().close();
  },
  async (T, p) => {
    p = await T.open(at, [[19, 19]]); await click(p, 'go'); await p.clock.runFor(75000); ok('the time is up, the lap goes on', await p.evaluate(() => GIOCO.state), 'run'); ok('without a word', await text(p, 'tpH'), '');
    await click(p, 'pz'); await p.clock.runFor(500); await click(p, 'go'); await p.clock.runFor(500); ok('also after a pause', await p.evaluate(() => GIOCO.state === 'run' && document.getElementById('ov').hidden), true);
    await finish(p); ok('stopped at the finish', await text(p, 'tpH'), 'Ci vediamo fra un’ora'); ok('the race is over', await p.evaluate(() => GIOCO.state), 'menu');
    await p.keyboard.press('KeyP'); await p.clock.runFor(500); ok('the P key does not go round it', await text(p, 'tpH'), 'Ci vediamo fra un’ora');
    await jump(p, 30); await p.reload(); await ready(p); await click(p, 'go'); await p.clock.runFor(500); ok('still closed at 15:31, also after opening the game again', await text(p, 'tpH'), 'Ci vediamo fra un’ora'); await jump(p, 28); ok('still closed just before the hour', await text(p, 'tpH'), 'Ci vediamo fra un’ora'); await jump(p, 4); ok('open again after a whole hour', await text(p, 'go'), 'Partenza'); ok('with all the minutes', await text(p, 'leftT'), /ancora 20 minuti/); await p.context().close();
  },
  async (T, p) => {
    p = await T.open(at); await click(p, 'go'); await p.clock.runFor(5000); await finish(p); ok('with time left one lap follows the other', await p.evaluate(() => GIOCO.state === 'run' && document.getElementById('lap').textContent), '2'); await p.context().close();
  },
  async (T, p) => {
    T.limits = L(20, 60); p = await T.open(at, [[300, 20], [200, 20], [50, 10], [9, 9]]); await click(p, 'go'); await p.clock.runFor(75000); await finish(p); ok('the hour of the day ends at the finish', await text(p, 'tpH'), 'Ci vediamo domani'); await p.context().close();
  },
  async (T, p) => {
    p = await T.open(at, [[21, 20]]); await click(p, 'go'); await p.clock.runFor(500); ok('closed also after opening the game again', await text(p, 'tpH'), 'Ci vediamo fra un’ora');
    await click(p, 'tpX'); await p.clock.runFor(500); ok('the first screen says when', await text(p, 'leftT'), 'Tempo di pausa: si gioca di nuovo alle 15:59.');
    T.limits = L(30, 60); await click(p, 'go'); await p.clock.runFor(62000); await new Promise((r) => setTimeout(r, 300)); await p.clock.runFor(600); ok('more time in the file opens a game already closed', await text(p, 'go'), 'Partenza'); ok('and is shown', await text(p, 'leftT'), /ancora 10 minuti/);
    T.limits = null; await p.reload(); await ready(p); ok('without a connection the last limits hold', await text(p, 'leftT'), /ancora (9|10) minuti/); await p.context().close();
  },
  async (T, p) => {
    T.limits = L(20, 60); p = await T.open(at, [[300, 20], [200, 20], [100, 20]]); await click(p, 'go'); await p.clock.runFor(500); ok('an hour driven today', await text(p, 'tpH'), 'Ci vediamo domani'); await jump(p, 8 * 60); ok('closed until the evening', await text(p, 'tpH'), 'Ci vediamo domani'); await jump(p, 61); ok('open after midnight', await text(p, 'go'), 'Partenza'); await p.context().close();
  },
  async (T, p) => {
    p = await T.open('2026-03-10T08:00:00+01:00', [[700, 60]]); ok('yesterday does not count', await text(p, 'leftT'), /ancora 20 minuti.* restano 60/); await p.context().close();
  },
  async (T, p) => {
    T.limits = L(20, 60, false); p = await T.open(at, [[70, 60]]); ok('turned off: nothing shown', await text(p, 'leftT'), ''); await click(p, 'go'); await p.clock.runFor(1000); ok('turned off: it can be played', await text(p, 'tpH'), ''); await p.context().close();
  },
  async (T, p) => {
    T.limits = L(0, 60); p = await T.open(at); await click(p, 'go'); await p.clock.runFor(500); ok('limit 0: never', await text(p, 'tpH'), 'Adesso non si può giocare'); await p.context().close();
  },
  async (T, p) => {
    T.limits = '{ broken'; p = await T.open(at); ok('a file with a mistake: the usual limits', await text(p, 'leftT'), /ancora 20 minuti.* restano 60/); await p.context().close();
  },
  async (T, p) => {
    // more players: the ranking waits behind the screen too
    T.limits = L(20, 60); p = await T.open(at, [[19, 19]]); await p.evaluate(() => { document.querySelector('[data-pm=multi]').click(); [...document.querySelectorAll('#names .name')].slice(0, 2).forEach((e, i) => { e.value = 'AB'[i]; e.dispatchEvent(new Event('input')); }); }); await click(p, 'go'); await p.clock.runFor(4500);
    await p.evaluate(() => GIOCO.put(GIOCO.TR.N - 3, 30)); await p.clock.runFor(4000); ok('first turn over', await text(p, 'next'), 'Tocca a B');
    await p.evaluate((k) => { const u = JSON.parse(localStorage.getItem(k)), m = Math.floor(Date.now() / 6e4); u[m] = 60; localStorage.setItem(k, JSON.stringify(u)); }, KEY); await p.evaluate(() => dispatchEvent(new Event('pagehide'))); await click(p, 'next'); await p.clock.runFor(500); ok('time up between two turns', await text(p, 'tpH'), 'Ci vediamo fra un’ora'); await jump(p, 62); ok('then the ranking comes back', await text(p, 'next'), 'Tocca a B'); await p.context().close();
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
