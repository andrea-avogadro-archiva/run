// Checks the starting lights: one more red at 3, 2 and 1, all green at VIA!, always together with the number, and gone after it.
// Usage: node prove/semaforo.js [folder for the pictures]
const { chromium } = require('playwright'), path = require('path');
(async () => {
  let bad = 0; const ok = (what, got, want) => { const good = JSON.stringify(got) === JSON.stringify(want); if (!good) bad++; console.log(good ? 'ok  ' : 'BAD ', what, good ? '' : `: ${JSON.stringify(got)} instead of ${JSON.stringify(want)}`); };
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1180, height: 690 } }); p.on('pageerror', (e) => ok('error in the page: ' + e.message, false, true));
  await p.goto('file://' + path.resolve(__dirname, '../index.html') + '?dpr=.5&pista=faroe'); await p.waitForFunction(() => window.GIOCO && GIOCO.state === 'menu', null, { timeout: 60000 });
  const look = () => p.evaluate(() => { const s = document.getElementById('sem'), c = [...s.children].map((e) => getComputedStyle(e).backgroundImage); return { n: document.getElementById('cd').textContent, seen: getComputedStyle(s).display !== 'none', red: c.filter((x) => x.includes('240, 34, 15')).length, green: c.filter((x) => x.includes('47, 212, 58')).length }; });
  ok('no lights in the menu', (await look()).seen, false);
  // every change of the number, seen at the moment it happens
  await p.evaluate(() => { window.__seen = []; new MutationObserver(() => { const s = document.getElementById('sem'), n = document.getElementById('cd').textContent, k = n + ':' + s.dataset.n; if (__seen[__seen.length - 1] !== k) __seen.push(k); }).observe(document.getElementById('cd'), { childList: true }); document.getElementById('turn').textContent = 'Tocca a Anna'; });
  await p.evaluate(() => document.querySelector('#go').click()); await p.evaluate(() => { document.getElementById('turn').hidden = false; });
  const seen = {}; for (const [n, red, green] of [['3', 1, 0], ['2', 2, 0], ['1', 3, 0], ['VIA!', 0, 3]]) { await p.waitForFunction((n) => document.getElementById('cd').textContent === n, n, { timeout: 40000, polling: 20 }); ok('at ' + n, await look(), { n, seen: true, red, green }); if (process.argv[2]) await p.screenshot({ path: path.join(process.argv[2], 'sem_' + n.replace('!', '') + '.png') }); }
  ok('number and lights change together', await p.evaluate(() => __seen), ['3:3', '2:2', '1:1', 'VIA!:0']);
  const R = await p.evaluate(() => ['sem', 'turn'].map((i) => { const r = document.getElementById(i).getBoundingClientRect(); return [r.top, r.bottom]; })); ok('the lights do not cover whose turn it is', R[1][0] >= R[0][1], true);
  await p.waitForFunction(() => document.getElementById('cd').hidden, null, { timeout: 40000 }); ok('gone after the start', (await look()).seen, false);
  await b.close(); console.log(bad ? bad + ' wrong' : 'all right'); process.exit(bad ? 1 : 0);
})();
