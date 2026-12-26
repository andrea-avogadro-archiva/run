// Checks the time of the last lap, shown over the record: not in the first lap, then always the lap just finished, and gone in a new race.
// Usage: node prove/giri.js [picture.png]
const { chromium } = require('playwright'), path = require('path');
(async () => {
  let bad = 0; const ok = (what, got, want) => { const good = JSON.stringify(got) === JSON.stringify(want); if (!good) bad++; console.log(good ? 'ok  ' : 'BAD ', what, good ? '' : `: ${JSON.stringify(got)} instead of ${JSON.stringify(want)}`); };
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1180, height: 690 }, deviceScaleFactor: 2 }); p.on('pageerror', (e) => ok('error in the page: ' + e.message, false, true));
  // a record that can't be beaten, or the game would stop to show it
  await p.addInitScript(() => { const T = 'sterrato-webgl-faroe'; localStorage.setItem(T + '-best', '1'); localStorage.setItem(T + '-top', JSON.stringify([{ t: 1, n: 'Ale', d: 1, v: 'rally' }])); window.__draw = false; for (const k of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) { const f = WebGL2RenderingContext.prototype[k]; WebGL2RenderingContext.prototype[k] = function (...a) { if (window.__draw) f.apply(this, a); }; } });
  await p.goto('file://' + path.resolve(__dirname, '../index.html') + '?dpr=1&pista=faroe'); await p.waitForFunction(() => window.GIOCO && GIOCO.state === 'menu', null, { timeout: 60000 });
  const click = (s) => p.evaluate((s) => document.querySelector(s).click(), s), run = () => p.waitForFunction(() => GIOCO.state === 'run', null, { timeout: 30000 });
  const box = async () => { await p.waitForTimeout(250); return p.evaluate(() => [...document.querySelectorAll('.times > *')].filter((e) => e.getClientRects().length && e.id !== 'tm').map((e) => e.textContent)); };
  // to the end of the lap; the answer is the time on the clock at the last step before the line, written as the game writes it
  const lap = () => p.evaluate(() => { const G = GIOCO, n = +document.getElementById('lap').textContent; G.c.s = G.TR.N - 40; G.c.d = 0; G.c.v = 30; let t = 0, i = 0; while (G.c.s > 100 && i++ < 600) { t = G.lapT; G.update(1 / 60); } t += 1 / 60; return `${Math.floor(t / 60)}:${(Math.floor(t * 10) % 600 / 10).toFixed(1).padStart(4, '0')}`; });
  await click('#go'); await run(); ok('first lap: no last time', await box(), ['Giro 1', 'Record 0:01.0']);
  await p.waitForTimeout(1500); const a = await lap(); ok('second lap: the first one, just over the record', await box(), ['Giro 2', 'Ultimo ' + a, 'Record 0:01.0']);
  const c = await lap(); ok('third lap: the second one', await box(), ['Giro 3', 'Ultimo ' + c, 'Record 0:01.0']); ok('and it is another time', a !== c, true);
  await click('#pz'); await click('#go'); ok('a pause changes nothing', (await box())[1], 'Ultimo ' + c);
  if (process.argv[2]) { await p.evaluate(() => { window.__draw = true; }); await p.waitForTimeout(1500); await p.screenshot({ path: process.argv[2] }); await p.evaluate(() => { window.__draw = false; }); }
  await click('#rst'); await click('#go'); await run(); ok('a new race starts without it', await box(), ['Giro 1', 'Record 0:01.0']);
  await b.close(); console.log(bad ? bad + ' wrong' : 'all right'); process.exit(bad ? 1 : 0);
})();
