// Checks the damage: every vehicle gets dented where it is hit, loses its lamps, cracks its rear window and steams; it is whole again at the next lap, and the driving never changes.
// Usage: node prove/danni.js [vehicle ...]     (needs Playwright)
const { chromium } = require('playwright'), path = require('path');
const page = 'file://' + path.resolve(__dirname, '../index.html');
const args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];

function check(v) {
  const G = GIOCO, { c, key, TR, DMG } = G, gl = G.gl, bad = [], out = {}, say = (ok, t) => { if (!ok) bad.push(t); };
  G.unpause(); G.state = 'run'; G.auto(false); G.setVeh(v); G.placeObs([]);
  const read = (m) => { const a = new Float32Array(m.n * 6); gl.bindBuffer(gl.ARRAY_BUFFER, m.vb); gl.getBufferSubData(gl.ARRAY_BUFFER, 0, a); return a; }, set = (z, n) => { G.mend(); z.forEach((q, i) => DMG.z[i] = q); DMG.n = n; return G.dented(); };
  // the red lamps that light up when braking, on the left and on the right
  const lamps = (m) => { const a = read(m), b = new Uint8Array(a.buffer), q = [0, 0]; for (let i = 0; i < m.n; i++) if (b[i * 24 + 21] === 1 && Math.abs(a[i * 6]) > .3 && a[i * 6 + 1] > .5) q[+(a[i * 6] > 0)]++; return q.map((n) => n > 0); };
  // 1. whole: it is the very same body; badly hit: still a sound one, only pushed in, and only so far
  const off = (m) => { const q = new Int8Array(read(m).buffer); let n = 0; for (let i = 0; i < m.n; i++) { const l = Math.hypot(q[i * 24 + 12], q[i * 24 + 13], q[i * 24 + 14]) / 127; if (l < .9 || l > 1.1) n++; } return n; };
  const whole = G.carM; G.mend(); say(G.dented() === whole, 'the whole car is not drawn as it was'); say(lamps(whole).join() === 'true,true', 'no lamps to break');
  let m = set([1.5, 1.5, 1.5, 1.5], 9); const a = read(m); let far = 0; const nor = off(m) / m.n, was = off(whole) / whole.n; const box = [0, 1, 2].map((k) => [whole.min[k], whole.max[k]]);
  for (let i = 0; i < m.n; i++) { for (let k = 0; k < 3; k++) { const x = a[i * 6 + k]; far = Math.max(far, isFinite(x) ? Math.max(box[k][0] - x, x - box[k][1]) : 99); } }
  out.triangles = Math.round(whole.n / 3) + ' -> ' + Math.round(m.n / 3); out.sticksOut = +far.toFixed(3); say(far < .09, 'something sticks out by ' + far); say(nor <= was + .0005, 'wrong normals: ' + nor + ', on the whole car ' + was); say(m.n < whole.n * 5, 'too many triangles: ' + m.n);
  const t = []; for (let i = 0; i < 9; i++) { DMG.key = ''; const t0 = performance.now(); G.dented(); t.push(performance.now() - t0); } out.ms = +t.sort((a, b) => a - b)[4].toFixed(1);
  // 2. each lamp goes out on its own side
  say(lamps(set([0, 1.2, 0, 0], 1)).join() === 'false,true', 'left lamp'); say(lamps(set([0, 0, 0, 1.2], 1)).join() === 'true,false', 'right lamp'); const less = set([0, 1.2, 0, 0], 1.5).n; say(set([0, 1.2, 0, 0], 1.7).n > less, 'no cracks in the glass');
  // 3. real knocks: into the edge on the left, then on the right, then a rock
  const s = (() => { for (let s = 200; s < TR.N; s++) if ([0, 30, 60, 90].every((q) => Math.abs(TR.K[(s + q) % TR.N]) < 1 / 250) && !TR.kind[s]) return s; })();
  const posts = G.SIGNS.splice(0);// the posts beside the road would be hit too
  for (const g of [-1, 1]) { let s = 100; while (s < TR.N - 120 && ![0, 20, 40, 60].every((q) => G.LIM[+(g > 0)][s + q] < 5 && Math.abs(TR.K[s + q]) < 1 / 150)) s++; say(s < TR.N - 120, 'no edge to try on side ' + g);
    G.mend(); G.put(s, 28, g * 3); c.rub = -9; key.g = true; key.l = g < 0; key.r = g > 0; for (let i = 0; i < 100 && !DMG.n; i++) G.step(1); key.l = key.r = key.g = false; const L = DMG.z[0] + DMG.z[1], R = DMG.z[2] + DMG.z[3]; say(g < 0 ? L > R * 3 : R > L * 3, 'the edge on side ' + g + ' gave ' + DMG.z); }
  const drive = (hurt) => { G.mend(); G.put(s, 20, 0); if (hurt) G.hurt(4, 0, 1); key.g = true; for (let i = 0; i < 90; i++) G.step(1); key.g = false; return [c.s, c.v].map((q) => q.toFixed(4)).join(); };
  G.mend(); G.put(s, 30, 0); c.rub = -9; G.placeObs([{ n: 'boulder', s: s + 7, d: 0, a: 1, k: 1 }]); key.g = true; G.step(90); key.g = false; G.placeObs([]); out.rock = DMG.z.map((q) => +q.toFixed(2)).join(' '); say(DMG.n > .5 && DMG.z[0] > .5 && DMG.z[2] > .5, 'the rock gave ' + out.rock);
  G.SIGNS.push(...posts); say(drive(false) === drive(true), 'the damage changes the driving');
  // 4. a lap with the automatic driver that goes straight into everything, then the finish line and the menu
  G.auto(true); G.dodge = false; G.mend(); G.put(4, 0); G.placeObs(G.rollObs()); let q = 0, top = 0; while (c.s < TR.N - 3 && q++ < 20000) { G.step(1); top = Math.max(top, DMG.n); if (c.s > TR.N - 4) break; } out.lap = +top.toFixed(2); G.auto(false); G.dodge = true;
  G.hurt(5, 0, 1); G.put(TR.N - 1, 30, 0); G.step(1); say(DMG.n > 0, 'gone too early'); G.step(10); say(DMG.n === 0 && G.dented() === G.carM, 'not mended at the next lap');
  G.hurt(5, 0, 1); G.setVeh(v === 'jeep' ? 'rally' : 'jeep'); say(DMG.n === 0, 'another vehicle starts damaged'); say(!gl.getError(), 'graphics error');
  return { out, bad };
}
(async () => {
  const only = process.argv.slice(2), browser = await chromium.launch({ args }); let wrong = false;
  const p = await browser.newPage({ viewport: { width: 320, height: 200 } }); p.on('pageerror', (e) => { wrong = true; console.log('BAD', e.message); });
  await p.goto(page + '?dpr=1&pista=montagna'); await p.waitForFunction(() => window.GIOCO && GIOCO.state === 'menu', null, { timeout: 90000 });
  for (const v of only.length ? only : ['rally', 'jeep', 'pickup', 'suv']) { const { out, bad } = await p.evaluate(check, v); console.log(v, JSON.stringify(out)); for (const q of bad) { wrong = true; console.log('BAD', v, q); } }
  await browser.close(); console.log(wrong ? 'something is wrong' : 'all right'); process.exit(wrong ? 1 : 0);
})();
