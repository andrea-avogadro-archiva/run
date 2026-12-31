// Checks the vehicles: how they drive, the mud that sticks to them and the ford that washes it off, the name on the rear window, the choice in the menu and the records of each one.
// Usage: node prove/veicoli.js     (needs Playwright)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..'), args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
let bad = 0;
const ok = (what, got, want = true) => { const good = want instanceof RegExp ? want.test(got) : JSON.stringify(got) === JSON.stringify(want); if (!good) bad++; console.log(good ? 'ok  ' : 'BAD ', what, good ? '' : `: ${JSON.stringify(got)} instead of ${want}`); };
const server = http.createServer((q, r) => { let f = new URL(q.url, 'http://x').pathname; if (f.endsWith('/')) f += 'index.html'; const p = path.join(root, f); if (!p.startsWith(root) || !fs.existsSync(p)) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', f.endsWith('.html') ? 'text/html' : f.endsWith('.json') ? 'application/json' : 'application/octet-stream'); r.end(fs.readFileSync(p)); });

async function open(browser, track, saved = {}) {
  const p = await (await browser.newContext({ viewport: { width: 1180, height: 820 }, serviceWorkers: 'block' })).newPage(); p.on('pageerror', (e) => ok('error in the page: ' + e.message, false));
  await p.addInitScript((s) => { for (const k in s) if (localStorage.getItem(k) === null) localStorage.setItem(k, s[k]); for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) WebGL2RenderingContext.prototype[k] = () => {}; }, saved);// nothing is looked at here
  await p.goto(`http://localhost:${server.address().port}/?dpr=1&pista=${track}`); await ready(p); return p;
}
const ready = (p) => p.waitForFunction(() => window.GIOCO && GIOCO.state === 'menu' && !document.getElementById('go').disabled, null, { timeout: 60000 });
const text = (p, s) => p.evaluate((s) => { const e = document.querySelector(s); return e && e.getClientRects().length ? e.textContent : ''; }, s), click = (p, s) => p.evaluate((s) => document.querySelector(s).click(), s);
const store = (p, k) => p.evaluate((k) => localStorage.getItem(k), k), run = (p) => p.waitForFunction(() => GIOCO.state === 'run', null, { timeout: 30000 });
// the last metres of a lap, without the hook that tells the game it is a test
const finish = (p) => p.evaluate(() => { GIOCO.c.s = GIOCO.TR.N - 2; GIOCO.c.d = 0; GIOCO.c.v = 30; });

const CASES = {
  async driving(b) {
    // no track has both the mud and the ford: the mud is tried in Holland, all the rest in Iceland
    const measure = (p) => p.evaluate(() => { const G = GIOCO, { c, key, TR, road } = G, out = {}; G.unpause(); G.state = 'run'; const only = (k) => { key.g = key.b = key.l = key.r = false; if (k) key[k] = true; };
      // held at one place of the road, so only the speed changes
      const top = (s, d, from, k = 'g') => { G.put(s, from / 3.6, d); only(k); for (let i = 0; i < 1500; i++) { c.s = s; c.d = d; c.vd = 0; c.y = road(s, d).y; c.air = false; G.step(1); } return Math.round(c.v * 3.6); };
      const mid = (id) => TR.pl[id], drive = (a, z, v) => { G.put(a, v); let m = c.dirt; for (let i = 0; i < 1500 && c.s < z; i++) { only(c.v < v ? 'g' : ''); c.d = 0; G.step(1); m = Math.max(m, c.dirt); } return m; };
      for (const v of Object.keys(G.VEHS)) { G.setVeh(v); c.dirt = 0; const o = out[v] = {}; o.top = top(60, 0, 120); o.grass = top(60, 5.3, 120); if (TR.pl.mud1) o.mud = top(mid('mud1'), 0, 120); if (TR.pl.ford) o.ford = top(mid('ford'), 0, 120);
        G.put(60, 0); only('g'); let n = 0; while (c.v < 100 / 3.6 && n < 2000) { c.s = 60; c.d = 0; c.air = false; G.step(1); n++; } o.to100 = +(n / 60).toFixed(1);
        c.dirt = 0; drive(60, 90, 15); o.clean = c.dirt; if (TR.pl.mud1) { o.dirty = +drive(mid('mud1') - 40, mid('mud1') + 40, 15).toFixed(2); drive(mid('mud1') + 41, mid('mud1') + 70, 15); o.stays = +c.dirt.toFixed(2); } if (TR.pl.ford) { c.dirt = 1; drive(mid('ford') - 25, mid('ford') + 25, 15); o.washed = +c.dirt.toFixed(2); } }
      only(); return out; });
    const h = await open(b, 'olanda'), mud = await measure(h); await h.context().close();
    const p = await open(b, 'islanda'), r = await measure(p); for (const v in r) for (const k of ['mud', 'dirty', 'stays']) r[v][k] = mud[v][k];
    console.log('     ', JSON.stringify(r));
    ok('top speed', [r.rally.top, r.jeep.top, r.pickup.top, r.suv.top], [160, 136, 149, 154]);
    ok('the jeep is the slowest to get going, then the pickup and the SUV', r.jeep.to100 > r.pickup.to100 && r.pickup.to100 > r.suv.to100 && r.suv.to100 > r.rally.to100);
    for (const k of ['grass', 'mud', 'ford']) ok(`${k}: the jeep goes fastest, then the pickup and the SUV`, r.jeep[k] > r.pickup[k] && r.pickup[k] > r.suv[k] && r.suv[k] > r.rally[k]);
    for (const v in r) { ok(v + ' stays clean on the dry road', r[v].clean, 0); ok(v + ' gets dirty in the mud', r[v].dirty > .1 && r[v].stays === r[v].dirty); ok(v + ' leaves most of the mud in the ford, that in Iceland is short', r[v].washed < .25); }
    // the name: on every vehicle, for short and long names, how far its letters reach on the glass
    const n = await p.evaluate(() => { const G = GIOCO, gl = G.gl, out = []; for (const v of Object.keys(G.VEHS)) for (const t of ['Leo', 'Al', 'Massimiliano', 'WWWWWWWWWWWW', 'Niccolò', 'I']) { G.setVeh(v); G.setName(t); const g = G.VEHS[v].tag, [x0, y0] = g.at(0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, G.nameM.vb); const n = gl.getBufferParameter(gl.ARRAY_BUFFER, gl.BUFFER_SIZE) / 24, a = new Float32Array(n * 6); gl.getBufferSubData(gl.ARRAY_BUFFER, 0, a); let w = 0, lo = 9, hi = -9; for (let i = 0; i < n; i++) { w = Math.max(w, Math.abs(a[i * 6] - x0)); lo = Math.min(lo, a[i * 6 + 1]); hi = Math.max(hi, a[i * 6 + 1]); } out.push([v, t, 2 * w <= g.w + .001, lo >= y0 - g.h / 2 - .001 && hi <= y0 + g.h / 2 + .001, hi - lo > .03]); } G.setName(''); return { out, none: G.nameM === null }; });
    for (const q of n.out) ok(`${q[1]} fits in the window of the ${q[0]}`, q.slice(2), [true, true, true]); ok('no name, nothing on the window', n.none);
    await p.context().close();
  },
  async menu(b) {
    const T = 'sterrato-webgl-faroe', p = await open(b, 'faroe', { [T + '-best']: '100', [T + '-top']: JSON.stringify([{ t: 100, n: 'Ale', d: 1, v: 'rally' }]) });
    ok('it starts with the rally car', await text(p, '#vehs [aria-checked=true]'), 'Rally'); ok('and its old record', await text(p, '#trk [data-t=faroe] small'), 'Record 1:40.0');
    await click(p, '#vehs [data-v=jeep]'); ok('the jeep is chosen', await p.evaluate(() => GIOCO.veh), 'jeep'); ok('it has no record yet', await text(p, '#trk [data-t=faroe] small'), 'Nessun record');
    await p.reload(); await ready(p); ok('the choice is kept', [await text(p, '#vehs [aria-checked=true]'), await p.evaluate(() => GIOCO.veh)], ['Jeep', 'jeep']);
    await click(p, '#go'); await run(p); ok('alone, no name on the window', await p.evaluate(() => GIOCO.nameM === null)); await click(p, '#pz'); ok('no change of vehicle in the pause', await text(p, '#vehs'), ''); await click(p, '#go');
    await finish(p); await p.waitForFunction(() => !document.getElementById('newrec').hidden, null, { timeout: 20000 }); ok('a slower car can have its own record', await text(p, '#nrT'), 'Isole Faroe, Jeep');
    await p.fill('#nrN', 'Bea'); await click(p, '#newrec button[type=submit], #newrec .go'); ok('the records of the jeep', await text(p, '#recs .now span'), 'Bea'); await click(p, '#recV [data-v=rally]'); ok('those of the rally car are as before', await text(p, '#recs section'), /1:40\.0Ale/);
    await click(p, '#recV [data-v=pickup]'); ok('none for the pickup', await text(p, '#recs section'), /Nessun record/); ok('saved apart', [JSON.parse(await store(p, T + '-top')).length, JSON.parse(await store(p, T + '-jeep-top'))[0].v], [1, 'jeep']);
    await click(p, '#recV [data-v=suv]'); ok('none for the SUV', await text(p, '#recs section'), /Nessun record/); await click(p, '#recX'); ok('looking does not change the vehicle', [await p.evaluate(() => GIOCO.veh), await text(p, '#vehs [aria-checked=true]')], ['jeep', 'Jeep']); await p.context().close();
  },
  async race(b) {
    const p = await open(b, 'faroe', { 'sterrato-webgl-players': JSON.stringify({ multi: true, n: 2, names: ['Anna', 'Massimiliano'] }), 'sterrato-webgl-vehicle': 'pickup' }), name = () => p.evaluate(() => GIOCO.nameM && GIOCO.name);
    await click(p, '#go'); await run(p); ok('the first player on the window', await name(), 'ANNA'); await finish(p); await p.waitForFunction(() => !document.getElementById('raceP').hidden, null, { timeout: 20000 }); ok('the vehicle in the ranking', await text(p, '#rcM'), /Pickup|Anna/);
    await click(p, '#next'); await run(p); ok('then the second', await name(), 'MASSIMILIANO'); ok('same vehicle', await p.evaluate(() => GIOCO.veh), 'pickup'); await click(p, '#rst'); ok('back in the menu, no name', await name(), null); await p.context().close();
  },
};
(async () => {
  await new Promise((r) => server.listen(0, r)); const browser = await chromium.launch({ args }), only = process.argv.slice(2);
  await Promise.all(Object.keys(CASES).filter((k) => !only.length || only.includes(k)).map((k) => CASES[k](browser).catch((e) => { bad++; console.log('BAD ', k, 'did not finish:', e.message); })));
  await browser.close(); server.close(); console.log(bad ? bad + ' wrong' : 'all right'); process.exit(bad ? 1 : 0);
})();
