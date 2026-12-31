// Compares how heavy each track is to draw, against the Faroe Islands, the track already measured at 60 frames a second on the iPad.
// The graphics are emulated by the processor here, so the milliseconds mean nothing by themselves: only the ratio between the tracks does,
// and it can't replace the test on the iPad (add ?misura to the address). One track at a time, or they would slow each other down.
// Usage: node prove/fotogrammi.js [track ...]
const { chromium } = require('playwright'), path = require('path');
const page = 'file://' + path.resolve(__dirname, '../index.html');
const args = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
(async () => {
  const only = process.argv.slice(2), browser = await chromium.launch({ args }); let ref = 0;
  for (const t of only.length ? only : ['faroe', 'bosco', 'canyon', 'montagna', 'islanda', 'olanda', 'parigi']) {
    const p = await browser.newPage({ viewport: { width: 590, height: 410 } }); await p.goto(page + '?dpr=1&pista=' + t); await p.waitForFunction(() => window.GIOCO && GIOCO.state === 'menu', null, { timeout: 60000 });
    const r = await p.evaluate(() => { const G = GIOCO, g = G.gl, x = new Uint8Array(4), o = []; G.unpause(); G.state = 'idle'; G.auto(true);
      for (let i = 0; i < 24; i++) { const s = 30 + i * G.TR.N / 24; G.state = 'run'; G.put(s, 28); G.step(10); G.state = 'idle'; let best = 1e9; for (let k = 0; k < 3; k++) { const t0 = performance.now(); G.draw(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, x); best = Math.min(best, performance.now() - t0); } o.push({ s: Math.round(s), ms: best, tri: G.stats.tri, calls: G.stats.calls }); }
      let cpu = 0; for (let k = 0; k < 40; k++) { const t0 = performance.now(); G.step(1); cpu += performance.now() - t0; } return { o, step: cpu / 40, build: G.stats.build }; });
    const ms = r.o.map((q) => q.ms).sort((a, b) => a - b), mean = ms.reduce((a, b) => a + b) / ms.length, top = r.o.reduce((a, b) => b.ms > a.ms ? b : a); if (!ref) ref = mean;
    console.log(t.padEnd(9), `average ${mean.toFixed(0)} ms (${(mean / ref * 100).toFixed(0)}% of the first)  heaviest ${top.ms.toFixed(0)} ms at ${top.s} m  triangles ${Math.round(r.o.reduce((a, q) => a + q.tri, 0) / r.o.length / 1000)}k, at most ${Math.round(Math.max(...r.o.map((q) => q.tri)) / 1000)}k  draw calls at most ${Math.max(...r.o.map((q) => q.calls))}  driving ${r.step.toFixed(2)} ms  loading ${Math.round(r.build)} ms`);
    await p.close();
  }
  await browser.close();
})();
