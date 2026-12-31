// Checks the garage: it can be left alone, what is chosen there (alone and with more players) lasts as long as it should, and the set-up changes the driving while the looks don't.
// Usage: node prove/garage.js [case ...]     (needs Playwright)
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

const RED = '#c81c10', sel = (p) => p.evaluate(() => JSON.stringify(GIOCO.SET.filter((q) => Object.keys(q).length), ['col', 'rim', 'num', 'tyre', 'eng', 'susp']));
const mounted = (p) => p.evaluate(() => { const m = GIOCO.VEHS[GIOCO.veh].m; return [m.b, m.w]; }), shown = (p, id) => p.waitForFunction((id) => !document.getElementById(id).hidden, id, { timeout: 20000 });
const pick = async (p, ...l) => { for (const s of l) await click(p, s); };

const CASES = {
  // the set-up on the road: each choice gives something and takes something else away
  async driving(b) {
    await Promise.all([['faroe', 'tar', 60], ['islanda', 'gra', 1590]].map(async ([track, road, at]) => {// at: where the car is held, on asphalt or on gravel
      const p = await open(b, track), r = await p.evaluate((at) => { const G = GIOCO, { c, key, TR, KIT } = G, out = {}, only = (k) => { key.g = key.b = key.l = key.r = false; if (k) key[k] = true; }; G.unpause(); G.state = 'run'; const F = G.road;
        const hold = (d, k, n, each) => { for (let i = 0; i < n; i++) { only(k); const s = c.s; G.step(1); c.s = s; if (d !== null) { c.d = d; c.vd = 0; } c.y = F(s, c.d).y; c.air = false; if (each && each(i)) return i; } return n; };
        // from 25 m/s: the time to stop; how much the body leans from one side to the other (the slope of the road doesn't count)
        const stop = () => { G.put(at, 25); return +(hold(0, 'b', 600, () => c.v <= 0) / 60).toFixed(2); };
        const lean = () => { const [r, l] = ['r', 'l'].map((k) => { G.put(at, 25); hold(0, k, 60, () => { c.v = 25; }); return c.rol; }); return Math.abs(r - l); };
        const turn = () => { G.put(at, 25, -2); c.st = 1; let n = 0; hold(null, 'r', 40, () => { c.v = 25; }); return +(c.vd).toFixed(3); };
        for (const v in G.VEHS) { G.setVeh(v); const V = out[v] = {}; for (const k in KIT) for (const o in KIT[k].o) { G.SET[0] = { [k]: o }; G.suit(0); const q = V[k + ' ' + o] = {};
          G.put(at, 30); hold(0, 'g', 1300); q.top = Math.round(c.v * 3.6); G.put(at, 0); q.to80 = +(hold(0, 'g', 1500, () => c.v > 80 / 3.6) / 60).toFixed(2); G.put(at, 30); hold(5.3, 'g', 1300); q.grass = Math.round(c.v * 3.6); q.turn = turn(); q.stop = stop(); q.lean = lean(); }
          G.SET[0] = {}; G.suit(0); V.same = Object.keys(G.D).every((k) => G.D[k] === (k in G.VEHS[v].drive ? G.VEHS[v].drive[k] : k === 'ride' ? 0 : 1));
          G.SET[0] = { col: '#1c3f9e', num: 7, rim: 'mesh' }; const D0 = JSON.stringify(G.D); G.suit(0); V.looks = JSON.stringify(G.D) === D0; }
        // whole laps with the automatic driver and every mix of parts
        const laps = {}; G.setVeh('rally'); G.auto(true); G.placeObs([]);
        for (const [n, q] of [['as it comes', {}], ['road', { tyre: 'road', susp: 'stiff', eng: 'fast' }], ['rough', { tyre: 'mud', susp: 'soft', eng: 'quick' }]]) { G.SET[0] = q; G.suit(0); G.put(0, 0); G.placeObs([]); let i = 0, s = 0, far = 0; while (i < 60 * 400) { G.step(1); i++; far = Math.max(far, Math.abs(c.d)); if (c.s < s - 100) break; s = c.s; G.state = 'run'; } laps[n] = [Math.round(i / 6) / 10, +far.toFixed(1)]; }
        G.auto(false); out.laps = laps; return out; }, at);
      console.log('     ', track, JSON.stringify(r.laps), JSON.stringify(r.rally));
      for (const [n, [t]] of Object.entries(r.laps)) ok(`${track}: a whole lap, ${n}`, t > 30 && t < 390);
      for (const v of ['rally', 'jeep', 'pickup', 'suv']) { const q = r[v], say = (t, w) => ok(`${track}, ${v}: ${t}`, w), std = q['eng mid']; ok(`${track}, ${v}: untouched, it drives as before the garage`, q.same); say('the looks change nothing', q.looks);
        say('the quick engine starts faster and goes less far', q['eng quick'].to80 < std.to80 && q['eng quick'].top < std.top); say('the engines are far apart: at least 40% in the time to 80 km/h', q['eng fast'].to80 > q['eng quick'].to80 * 1.4); say('soft springs lean more than twice as much as stiff ones', q['susp soft'].lean > q['susp stiff'].lean * 2);
        { const [good, poor] = road === 'tar' ? ['road', 'mud'] : ['mud', 'road'], a = q['tyre ' + good], z = q['tyre ' + poor]; say('the right tyres turn and brake at least 15% better than the wrong ones', a.turn > z.turn * 1.15 && z.stop > a.stop * 1.15); }
        say('the fast one the other way round', q['eng fast'].to80 > std.to80 && q['eng fast'].top > std.top);
        say('mud tyres are faster on the grass, asphalt tyres slower', q['tyre mud'].grass > std.grass && q['tyre road'].grass < std.grass);
        if (road === 'tar') { say('asphalt tyres turn best, mud tyres worst', q['tyre road'].turn > std.turn && std.turn > q['tyre mud'].turn); say('stiff turns better than soft', q['susp stiff'].turn > std.turn && std.turn > q['susp soft'].turn); }
        else { say('asphalt tyres turn worst', q['tyre road'].turn < std.turn); say('soft turns better than stiff', q['susp soft'].turn > std.turn && std.turn > q['susp stiff'].turn); } }
      await p.context().close(); }));
  },
  // shapes: every mix can be built, a wheel keeps its size, nothing is left behind in the memory of the graphics chip
  async shapes(b) {
    const p = await open(b, 'faroe'), r = await p.evaluate(() => { const G = GIOCO, gl = G.gl, bad = []; let n = 0, live = 0; G.showCar(false); const mk = gl.createVertexArray.bind(gl), rm = gl.deleteVertexArray.bind(gl); gl.createVertexArray = () => (live++, mk()); gl.deleteVertexArray = (v) => (v && live--, rm(v)); const box = (m) => [...m.min, ...m.max];
      for (const v in G.VEHS) { G.setVeh(v); G.SET[0] = {}; G.suit(0); const [b0, w0] = G.VEHS[v].m, was = box(b0), wh = box(w0), l0 = live;
        for (const rim of [null, ...Object.keys(G.RIMS)]) for (const tyre in G.KIT.tyre.o) { G.SET[0] = { rim, tyre }; G.suit(0); n++; const q = box(G.VEHS[v].m[1]); if (q.some((x, i) => !(Math.abs(x - wh[i]) < .03))) bad.push([v, rim, tyre, q.map((x) => +x.toFixed(3))]); }
        for (const num of [1, 7, 44, 99, 111, 888]) for (const col of Object.values(G.COLS)) { G.SET[0] = { num, col }; G.suit(0); n++; const q = box(G.VEHS[v].m[0]); if (q.some((x, i) => !(Math.abs(x - was[i]) < .001))) bad.push([v, num, col]); }
        if (live !== l0) bad.push([v, 'left behind', live - l0]); const m = G.VEHS[v].m[0]; G.suit(0); if (m !== G.VEHS[v].m[0]) bad.push('built again for nothing'); }
      for (const v in G.VEHS) { G.setVeh(v); G.SET[0] = {}; G.suit(0); const l0 = live, size = box(G.VEHS[v].m[0]); for (const rim of [null, ...Object.keys(G.RIMS)]) for (const [num, tyre] of [[7, 'mud'], [888, 'road']]) { G.SET[0] = { rim, num, tyre }; n++; const q = box(G.showCar().m); if (q.some((x, i) => Math.abs(x - size[i]) > .16)) bad.push([v, 'close up', q.map((x, i) => +(x - size[i]).toFixed(2))]); } G.showCar(false); if (live !== l0) bad.push([v, 'close up, left behind', live - l0]); }
      return { n, bad: bad.slice(0, 5), err: gl.getError() }; });
    ok(`${r.n} mixes of looks`, [r.bad, r.err], [[], 0]); await p.context().close();
  },
  async alone(b) {
    const T = 'sterrato-webgl-faroe', p = await open(b, 'faroe', { [T + '-best']: '9999', [T + '-top']: JSON.stringify([{ t: 9999, n: 'Ale', d: 1, v: 'rally' }]) });
    await p.waitForFunction(() => GIOCO.SHOW && GIOCO.SHOW.b.startsWith('rally')); ok('the first screen shows the vehicle close up', true); await click(p, '#go'); await run(p); ok('in the race, not the close-up one', await p.evaluate(() => GIOCO.SHOW), null); ok('without the garage the car is as it comes', [await sel(p), (await mounted(p))[0]], ['[]', RED + ',16,']); await click(p, '#pz'); ok('no garage in the pause', await text(p, '#garB'), ''); await click(p, '#rst');
    await click(p, '#garB'); ok('the garage is open', [await text(p, '#garP h1'), await p.evaluate(() => GIOCO.gar)], ['GARAGE', true]); ok('alone, no tabs for the players', await text(p, '#garW'), '');
    await pick(p, '[aria-label=blu]', '[data-k=turbo]'); await p.focus('#garN'); await p.keyboard.type('a1b-7.'); ok('only digits can be written', await p.evaluate(() => document.getElementById('garN').value), '17'); ok('no other buttons for the number', await p.evaluate(() => document.querySelectorAll('.num button').length), 0); await pick(p, '[data-g=kit]', '#gar_tyre [data-k=road]', '#gar_eng [data-k=fast]', '#gar_susp [data-k=stiff]'); const all = '[{"col":"#1c3f9e","rim":"turbo","num":17,"tyre":"road","eng":"fast","susp":"stiff"}]', on = ['#1c3f9e,17,turbo', 'turbo,road'];
    ok('what was chosen', [await sel(p), await mounted(p)], [all, on]); await click(p, '#garX'); ok('back in the menu it is still there', [await sel(p), await text(p, '#go'), await p.evaluate(() => GIOCO.gar)], [all, 'Partenza', false]);
    await click(p, '#recB'); await click(p, '#recX'); ok('also after a look at the records', await sel(p), all);
    await click(p, '#garB'); await p.focus('#garN'); await p.fill('#garN', '5x'); await p.press('#garN', 'Enter'); ok('a number typed in', await p.evaluate(() => [GIOCO.SET[0].num, document.getElementById('garN').value]), [5, '5']); await p.fill('#garN', '0'); await p.evaluate(() => document.getElementById('garN').blur()); ok('0 is no number', await p.evaluate(() => [GIOCO.SET[0].num, document.getElementById('garN').value]), [5, '5']); await p.fill('#garN', ''); await p.keyboard.type('9876'); ok('up to three digits', await p.evaluate(() => [GIOCO.SET[0].num, document.getElementById('garN').value]), [987, '987']); await p.fill('#garN', ''); await p.keyboard.type('099'); ok('nor does it start with 0', await p.evaluate(() => [GIOCO.SET[0].num, document.getElementById('garN').value]), [99, '99']); ok('the vehicle seen close up', await p.evaluate(() => !!GIOCO.showCar().m)); 
    await click(p, '#garG'); ok('and gone when the race starts', await p.evaluate(() => GIOCO.SHOW), null); await run(p); const mine = await sel(p); ok('straight to the start with it', [(await mounted(p))[0], await p.evaluate(() => GIOCO.D.top > 1)], ['#1c3f9e,99,turbo', true]);
    await finish(p); await shown(p, 'newrec'); await p.fill('#nrN', 'Bea'); await click(p, '#newrec .go'); ok('one list of records, whatever the set-up', [JSON.parse(await store(p, T + '-top')).length, await text(p, '#recs .now span')], [2, 'Bea']);
    await click(p, '#again'); await run(p); ok('again, with the same car', [await sel(p), (await mounted(p))[0]], [mine, '#1c3f9e,99,turbo']); await click(p, '#pz'); await click(p, '#go'); ok('a pause changes nothing', await sel(p), mine); await click(p, '#rst'); ok('back at the first screen it is still the same', [await sel(p), (await mounted(p))[0], await p.evaluate(() => GIOCO.D.top > 1)], [mine, '#1c3f9e,99,turbo', true]);
    await Promise.all([p.waitForNavigation(), click(p, '#trk [data-t=islanda]')]); await ready(p); ok('and on another track, after a race', [await sel(p), (await mounted(p))[0]], [mine, '#1c3f9e,99,turbo']); await click(p, '#go'); await run(p); ok('also on the road', [await sel(p), await p.evaluate(() => GIOCO.D.top > 1)], [mine, true]); await click(p, '#pz'); await click(p, '#menu'); ok('and through the pause', await sel(p), mine);
    await click(p, '[data-pm=multi]'); ok('the first of more players does not get that car', [await sel(p), (await mounted(p))[0]], ['[]', RED + ',16,']); await Promise.all([p.waitForNavigation(), click(p, '#trk [data-t=faroe]')]); await ready(p); await click(p, '[data-pm=solo]'); ok('who plays alone finds it again', [await sel(p), (await mounted(p))[0]], [mine, '#1c3f9e,99,turbo']);
    await pick(p, '#garB', '[aria-label=viola]', '#garD'); ok('as it comes, with its button', [await sel(p), await p.evaluate(() => document.getElementById('garD').disabled)], ['[]', true]);
    await pick(p, '[aria-label=viola]', '#garX', '#vehs [data-v=jeep]'); await p.waitForFunction(() => GIOCO.SHOW && GIOCO.SHOW.b.startsWith('jeep')); ok('another vehicle wears the same choices', (await mounted(p))[0], '#5f2a8c,16,'); await Promise.all([p.waitForNavigation(), click(p, '#trk [data-t=olanda]')]); await ready(p); ok('another track, the same choices', [await sel(p), (await mounted(p))[0]], ['[{"col":"#5f2a8c"}]', '#5f2a8c,16,']); await p.reload(); await ready(p); ok('opened again, as it comes', await sel(p), '[]'); await p.context().close();
  },
  async race(b) {
    const save = (names) => ({ 'sterrato-webgl-players': JSON.stringify({ multi: true, n: 2, names }), 'sterrato-webgl-vehicle': 'pickup' }), q = await open(b, 'faroe', save(['Anna', ''])); await click(q, '#garB'); ok('no garage while a name is missing', [await text(q, '#garP h1'), await text(q, '#go')], ['', 'Partenza']); await q.context().close();
    const p = await open(b, 'faroe', save(['Anna', 'Leo'])), now = async () => [(await mounted(p))[0], await p.evaluate(() => GIOCO.name)], A = ['#5f2a8c,16,mesh', 'ANNA'], L = ['#dba507,16,five', 'LEO']; const turnTo = async () => { await click(p, '#next'); await run(p); }, end = async () => { await finish(p); await shown(p, 'raceP'); };
    await click(p, '#go'); await run(p); ok('without the garage, the pickup as it comes', await now(), ['#646d74,16,', 'ANNA']); await click(p, '#rst');
    await pick(p, '#garB', '[aria-label=viola]', '[data-k=mesh]', '#gar_tyre [data-k=mud]'); ok('the first player', [await now(), await text(p, '#garW [aria-checked=true]'), await text(p, '#garG')], [A, 'Anna', 'Avanti: Leo']);
    await click(p, '#garG'); ok('the second starts from a car as it comes', [await now(), await text(p, '#garG')], [['#646d74,16,', 'LEO'], 'Partenza']); await pick(p, '[aria-label=giallo]', '[data-k=five]', '#gar_eng [data-k=quick]'); await click(p, '#garW button'); ok('the tabs go back and forth', await now(), A);
    await pick(p, '#garG', '#garG'); await run(p); const D = () => p.evaluate(() => [GIOCO.D.tar < 1, GIOCO.D.acc > GIOCO.VEHS.pickup.drive.acc, GIOCO.veh]); ok('Anna starts, with hers', [await now(), await D()], [A, [true, false, 'pickup']]); await end(); await turnTo(); ok('Leo with his', [await now(), await D()], [L, [false, true, 'pickup']]); await end();
    ok('a rematch', await text(p, '#next'), 'Rivincita'); await turnTo(); ok('keeps the cars', await now(), A); await end(); await turnTo(); ok('of both', await now(), L); await click(p, '#rst'); ok('back at the first screen they are as they come', [await sel(p), (await mounted(p))[0]], ['[]', '#646d74,16,']); await click(p, '[data-pm=solo]'); ok('also for who plays alone', await sel(p), '[]'); await p.context().close();
  },
  // the page: everything fits, on a tablet held either way, and with four players
  async page(b) {
    const names = ['Massimiliano', 'WWWWWWWWWWWW', 'Niccolò', 'Bea']; for (const [w, h] of [[1180, 820], [820, 1180], [1080, 750], [1366, 1024]]) { const p = await open(b, 'faroe', { 'sterrato-webgl-players': JSON.stringify({ multi: true, n: 4, names }) }); await p.setViewportSize({ width: w, height: h });
      const out = (id) => p.evaluate((id) => { const bad = [], W = innerWidth, H = innerHeight; for (const e of document.querySelectorAll(`#${id} button,#${id} input`)) { const r = e.getClientRects()[0]; if (r && (r.left < 0 || r.right > W || r.top < 0 || r.bottom > H || r.height < 44)) bad.push([e.id || e.textContent.trim().slice(0, 12), Math.round(r.top), Math.round(r.bottom)]); } const s = [...document.querySelectorAll('#garA,#garS')].find((e) => e.getClientRects().length); return [bad, s ? Math.max(0, s.scrollHeight - s.clientHeight) : 0]; }, id);
      ok(`${w} x ${h}: menu`, (await out('home'))[0], []); await click(p, '#garB'); ok(`${w} x ${h}: looks`, await out('garP'), [[], 0]); await click(p, '[data-g=kit]'); ok(`${w} x ${h}: set-up`, await out('garP'), [[], 0]); await p.context().close(); }
  },
};
(async () => {
  await new Promise((r) => server.listen(0, r)); const browser = await chromium.launch({ args }), only = process.argv.slice(2);
  await Promise.all(Object.keys(CASES).filter((k) => !only.length || only.includes(k)).map((k) => CASES[k](browser).catch((e) => { bad++; console.log('BAD ', k, 'did not finish:', e.message); })));
  await browser.close(); server.close(); console.log(bad ? bad + ' wrong' : 'all right'); process.exit(bad ? 1 : 0);
})();
