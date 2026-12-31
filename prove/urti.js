// Checks that the car never goes through what stands beside the road, that it always gets back on the road by itself, and that hitting or leaning on the edge costs speed.
// Usage: node prove/urti.js [track ...]     (needs Playwright; every track is checked if none is given, with every vehicle or only the one in V)
// N=60 V=jeep node prove/urti.js bosco      (N: how many runs for each)
const { chromium } = require('playwright'), path = require('path');
const page = 'file://' + path.resolve(__dirname, '../index.html');
const args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

function check(runs) {
  const G = GIOCO, { c, key, TR, LIM, SOLIDS, road, BW, BL } = G, N = TR.N;
  let seed = 7 + runs; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // everything drawn beside the road, as circles: solid things and also those that should stay out of reach
  const all = SOLIDS.map((q) => ({ ...q, what: 'solid ' + q.m }));
  if (G.TREES) for (const p of G.TREES.list) all.push({ x: p.q[0], z: p.q[2], y: p.q[1], r: (G.KINDS[p.kind][1] || .8) * p.q[4], what: p.kind });
  for (const q of G.sheep().all) all.push({ x: q[0], z: q[2], y: q[1], r: .45, what: 'sheep' });
  for (const q of G.cows().all) all.push({ x: q[0], z: q[2], y: q[1], r: 1.2 * q[4], what: 'cow' });
  for (const q of G.horses().all) all.push({ x: q[0], z: q[2], y: q[1], r: 1.2 * q[4], what: 'horse' });
  for (let i = 0; i < G.rocks.n; i++) all.push({ x: G.rocks.F[i * 8], z: G.rocks.F[i * 8 + 2], y: G.rocks.F[i * 8 + 1], r: .5 * G.rocks.F[i * 8 + 4], what: 'rock' });
  const grid = new Map(), K = (i, j) => i * 4096 + j;
  for (const q of all) for (let i = Math.floor((q.x - q.r) / 8); i <= Math.floor((q.x + q.r) / 8); i++) for (let j = Math.floor((q.z - q.r) / 8); j <= Math.floor((q.z + q.r) / 8); j++) { if (!grid.has(K(i, j))) grid.set(K(i, j), []); grid.get(K(i, j)).push(q); }
  // how deep the bodywork is inside something
  const inside = () => { const P = road(c.s, c.d), a = Math.cos(c.yaw), b = Math.sin(c.yaw), fx = P.tx * a - P.tz * b, fz = P.tz * a + P.tx * b; let m = 0, w = null;
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const q of grid.get(K(Math.floor(P.x / 8) + i, Math.floor(P.z / 8) + j)) || []) { if (Math.abs(q.y - c.y) > 4.5) continue; const dx = q.x - P.x, dz = q.z - P.z, f = Math.abs(dx * fx + dz * fz), r = Math.abs(dz * fx - dx * fz), d = q.r - Math.hypot(Math.max(0, f - BL), Math.max(0, r - BW)); if (d > m) { m = d; w = q.what; } }
    return [m, w]; };
  let deepest = 0, what = null, where = 0, hits = 0, stuck = [], steps = 0, out = 0;
  for (let n = 0; n < runs; n++) {
    G.auto(false); const s = 40 + R() * (N - 80), side = R() < .5 ? -1 : 1, L = LIM[side > 0 ? 1 : 0][s | 0];
    G.put(s, 8 + R() * 36, side * R() * Math.min(3, L)); if (inside()[0] > .01) continue;
    // off the road on purpose: full throttle and the wheel turned to one side, with some changes of mind
    let st = side;
    for (let i = 0; i < 260; i++) { if (R() < .012) st = R() < .7 ? side : -st; key.g = R() < .97; key.b = false; key.l = st < 0; key.r = st > 0; const v = c.v; G.step(1); steps++; if (Math.abs(c.d) > 4.9) out++;
      const [d, w] = inside(); if (d > deepest) { deepest = d; what = w; where = c.s; } if (v - c.v > 2) hits++; }
    // then it has to be able to drive on: the player steers back towards the road
    const s0 = c.s; let k = 0; for (; k < 900 && Math.abs(c.d) > 4.4; k++) { key.g = true; key.l = c.d > 0; key.r = c.d < 0; G.step(1); const [d, w] = inside(); if (d > deepest) { deepest = d; what = w; where = c.s; } }
    if (k >= 900) stuck.push([Math.round(s0), Math.round(c.s), +c.d.toFixed(1)]);
  }
  key.l = key.r = key.g = false;
  return { runs, seconds: Math.round(steps / 60), offRoad: Math.round(out / steps * 100) + '%', hits, objects: all.length, deepestCm: +(deepest * 100).toFixed(1), what: deepest > .02 ? what + ' at ' + Math.round(where) + ' m' : '', stuck };
}
// What the edge of the road costs, on a straight with the edge near and the accelerator down: a touch, a blow, and two seconds spent leaning on it, as shares of the speed of who goes straight
function price() {
  const { c, key, TR, LIM, step, put } = GIOCO; let s = 60; while (s < TR.N - 160 && ![0, 20, 40, 60, 80].every((q) => Math.abs(TR.K[s + q]) < 1 / 250 && LIM[1][s + q] < 5)) s++; if (s >= TR.N - 160) return null;
  const go = (n, vd, way) => { put(s, 25, vd ? LIM[1][s] - .02 : 0); c.vd = vd; c.rub = -9; for (let i = 0; i < n; i++) { key.g = true; key.r = way > 0; key.l = way < 0 && i > 3 && i < 12; step(1); } key.g = key.l = key.r = false; return c.v; };
  const free = go(30, 0, 0); return { touch: +(1 - go(30, 1.5, -1) / free).toFixed(2), blow: +(1 - go(30, 6, -1) / free).toFixed(2), lean: +(1 - go(120, 1, 1) / go(120, 0, 0)).toFixed(2) };
}
(async () => {
  const only = process.argv.slice(2), browser = await chromium.launch({ args }); let bad = false;
  await Promise.all((only.length ? only : ['faroe', 'bosco', 'canyon', 'montagna', 'islanda', 'olanda', 'parigi']).map(async (t) => {
    const p = await browser.newPage({ viewport: { width: 320, height: 200 } }); await p.goto(page + '?dpr=1&pista=' + t); await p.waitForFunction(() => window.GIOCO && GIOCO.state === 'menu', null, { timeout: 60000 });
    await p.evaluate(() => { GIOCO.unpause(); GIOCO.state = 'run'; });
    for (const v of process.env.V ? [process.env.V] : await p.evaluate(() => Object.keys(GIOCO.VEHS))) { await p.evaluate((v) => GIOCO.setVeh(v), v); const r = await p.evaluate(check, +process.env.N || 500); r.price = await p.evaluate(price); if (r.deepestCm > 2 || r.stuck.length || r.price && !(r.price.touch > .02 && r.price.touch < r.price.blow && r.price.blow > .12 && r.price.blow < .3 && r.price.lean > .3)) bad = true; console.log(t, v, JSON.stringify(r)); }
    await p.close();
  }));
  await browser.close(); process.exit(bad ? 1 : 0);
})();
