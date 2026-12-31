// Checks the obstacles on the road: where they are laid down, what happens when the car runs into each kind, and that nobody gets stuck.
// Usage: node prove/ostacoli.js [track ...]     (needs Playwright; every track is checked if none is given)
const { chromium } = require('playwright'), path = require('path');
const page = 'file://' + path.resolve(__dirname, '../index.html');
const args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
const KINDS = { olanda: 'bike cow', parigi: 'bike', faroe: 'hay sheep', islanda: 'hay sheep', montagna: 'boulder stones', bosco: 'boulder drumB drumR hay tyres', canyon: 'boulder drumB drumR hay tyres' };

function check() {
  const G = GIOCO, { c, key, TR, SOFT, OBR } = G, N = TR.N, bad = [], out = {}, say = (ok, t) => { if (!ok && bad.length < 12) bad.push(t); };
  const drive = (n, each) => { for (let i = 0; i < n; i++) { G.step(1); if (each && each(i)) return i; } return n; };
  // 1. a thousand laps: how many, which ones, on open road and always with room to go round them
  const seen = {}, plans = []; let least = 9, empty = 0; const at = new Set();
  for (let i = 0; i < 1000; i++) { const p = G.rollObs(), spots = []; if (!p.length) empty++; plans.push(p);
    for (const o of p) { seen[o.n] = (seen[o.n] || 0) + 1; const s = o.s | 0; say(!TR.kind[s] && !TR.wet[s] && !(TR.mud[s] > .05) && s > 190 && s < N - 40, o.n + ' in a bad place at ' + s); at.add(s); if (!spots.some((q) => Math.abs(q[0].s - o.s) < 20)) spots.push([o]); else spots.find((q) => Math.abs(q[0].s - o.s) < 20).push(o); }
    say(spots.length <= 4, 'too many: ' + spots.length);
    for (const g of spots) { const a = Math.min(...g.map((o) => o.d - OBR[o.n])), b = Math.max(...g.map((o) => o.d + OBR[o.n])), room = Math.max(a + 4.8, 4.8 - b); least = Math.min(least, room); } }
  say(!empty, empty + ' laps without obstacles'); say(least > 2.1, 'only ' + least.toFixed(2) + ' m to go round'); out.kinds = Object.keys(seen).sort().join(' '); out.room = +least.toFixed(2); out.places = at.size;
  // 2. every kind, hit square on, at three speeds and with each vehicle
  const spot = plans.flat().find((o) => Math.abs(TR.K[o.s | 0]) < .004) || plans.flat()[0]; G.auto(false); G.state = 'run'; out.hits = {};
  for (const n of G.OBL) for (const v in G.VEHS) for (const v0 of [4, 20, 40]) { G.setVeh(v); G.put(spot.s - 6, v0, 0); key.g = key.b = key.l = key.r = false; G.placeObs([{ n, s: spot.s, d: .1, a: 1, k: 1.2 }]); key.g = true; const before = G.SOLIDS.length, name = n + ', ' + v + ' at ' + v0;
    let was = c.v, now = 0; const t = drive(600, () => { const hit = SOFT[n] ? !G.obs.length : c.v < was - 1.5; if (hit) now = c.v; else was = c.v; return hit; }); key.g = false; if (t >= 600) { say(false, name + ': nothing happened'); continue; }
    if (SOFT[n]) { const want = SOFT[n] + (1 - SOFT[n]) * G.VEHS[v].drive.heft; say(Math.abs(now / was - want) < .05, name + ': the speed went from ' + was + ' to ' + now); say(G.flung.length > 0, name + ': no pieces'); if (v === 'rally' && v0 === 40) out.hits[n] = Math.round(now / was * 100) + '%';
      let hi = 0; drive(900, () => { for (const p of G.flung) { hi = Math.max(hi, p.h); say(isFinite(p.s + p.d + p.h) && Math.abs(p.d) < 14 && p.h > -.01, name + ': a piece is lost'); } });
      if (n === 'sheep' || n === 'cow') { const p = G.flung[0]; say(p && p.up === 3 && p.roll === 0 && Math.abs(p.d) > 3.4, name + ': the animal did not get up and walk off: ' + JSON.stringify(p && [p.up, p.roll, p.d])); if (v0 === 40) out.jump = Math.max(out.jump || 0, +hi.toFixed(1)); } if (n === 'hay') say(!G.flung.length, name + ': straw left behind'); }
    else { drive(20); say(c.v < 6, name + ': it did not stop, ' + c.v); if (v === 'rally' && v0 === 40) out.hits[n] = Math.round(c.v / 40 * 100) + '%'; // then the accelerator alone has to get it past
      key.g = true; const k = drive(1200, () => { const t = G.touch(); say(!t || t.dep < .02, name + ': inside the rock'); return c.s > spot.s + 6; }); say(k < 1200, name + ': stuck behind it'); out.away = Math.max(out.away || 0, +(k / 60).toFixed(1)); key.g = false; }
    G.placeObs([]); say(G.SOLIDS.length === before - (SOFT[n] ? 0 : 1), name + ': rocks left behind'); }
  // 3. whole laps with obstacles: the automatic driver goes round them, or straight into them
  out.laps = {}; G.auto(true);
  for (const v in G.VEHS) for (const [dodge, laps] of [[true, 3], [false, 3]]) { G.setVeh(v); G.dodge = dodge; let all = 0, left = 0, worst = 0; for (let i = 0; i < laps; i++) { const p = plans.filter((p) => p.length > 3)[i * 7 + (dodge ? 0 : 3)]; G.put(4, 0); G.placeObs(p); all += p.length; let s = 0, still = 0; const k = drive(60 * 260, () => { still = c.v < .5 && c.s > 20 ? still + 1 : 0; worst = Math.max(worst, still); const end = c.s < s - 100; s = c.s; return end; }); say(k < 60 * 260, v + ': the lap never ends, at ' + c.s); left += G.obs.length; if (dodge && G.obs.length < p.length) (out.missed = out.missed || []).push(v + ' ' + p.filter((o) => !G.obs.some((q) => q.s === o.s)).map((o) => o.n + ' ' + Math.round(o.s) + ' ' + o.d.toFixed(1)).join(', ')); }
    out.laps[v + (dodge ? ' dodging' : ' straight')] = all - left + ' of ' + all + ' hit'; if (dodge) say(all - left <= 1, v + ': ' + (all - left) + ' could not be avoided');/* one may come while the car is in the air */ say(worst < 600, v + ': stopped for ' + worst / 60 + ' s'); }
  G.auto(false); G.dodge = true; G.state = 'menu'; return { out, bad };
}
(async () => {
  const only = process.argv.slice(2), browser = await chromium.launch({ args }); let wrong = false;
  await Promise.all((only.length ? only : Object.keys(KINDS)).map(async (t) => {
    const p = await browser.newPage({ viewport: { width: 320, height: 200 } }); p.on('pageerror', (e) => { wrong = true; console.log('BAD', t, e.message); });
    await p.goto(page + '?dpr=1&pista=' + t); await p.waitForFunction(() => window.GIOCO && GIOCO.state === 'menu', null, { timeout: 90000 });
    const { out, bad } = await p.evaluate(check); if (out.kinds !== KINDS[t]) bad.push('kinds: ' + out.kinds);
    // 4. in the real game: they are there when a lap starts, new ones come with every lap, none are left in the menu
    const g = await p.evaluate(() => { const G = GIOCO; document.getElementById('go').click(); const a = G.obs.length, A = JSON.stringify(G.obs.map((o) => o.s)); G.state = 'run'; let other = 0; for (let i = 0; i < 6; i++) { G.put(G.TR.N - 2, 30); G.step(20); if (JSON.stringify(G.obs.map((o) => o.s)) !== A) other++; } const b = G.obs.length; document.getElementById('rst').click(); return { a, b, other, menu: G.obs.length, state: G.state }; });
    if (!g.a || !g.b || g.other < 5 || g.menu) bad.push('start, laps, menu: ' + JSON.stringify(g));
    console.log(t, JSON.stringify(out)); for (const q of bad) { wrong = true; console.log('BAD', t, q); } await p.close();
  }));
  await browser.close(); console.log(wrong ? 'something is wrong' : 'all right'); process.exit(wrong ? 1 : 0);
})();
