// Checks how the game chooses the sharpness of the picture: down when the frames are too few, up again when there is room, without going back and forth.
// Tablets are made up here: each says how long a frame takes with the pixels of a size, at a moment of the drive. No browser is needed.
// Usage: node prove/nitidezza.js
const fs = require('fs'), path = require('path'), src = fs.readFileSync(path.resolve(__dirname, '../index.html'), 'utf8');
const TARGET = +src.match(/const TARGET=(\d+)/)[1], SIZES = JSON.parse(src.match(/SIZES=(\[[^\]]+\])/)[1].replace(/([[,])\./g, '$10.')), a = src.indexOf('const RISE='), code = src.slice(a, src.indexOf('function resize(){', a));
const tuner = new Function('TARGET', code + ';return tuner')(TARGET);
let bad = 0; const ok = (what, good, note = '') => { if (!good) bad++; console.log(good ? 'ok  ' : 'BAD ', what, note); };
// need(size, seconds): ms to draw a frame. The screen shows at most 60 a second; a frame that comes late is shown a little later, not always at the next beat, as on the iPad
function drive(need, minutes, from = 0) { let lv = from, saved = from, t = 0, slow = 0, seed = 3; const moves = [], R = () => (seed = (seed * 16807) % 2147483647) / 2147483647, tune = tuner(SIZES.length, lv, (k) => { moves.push([Math.round(t / 100) / 10, lv, k]); lv = k; }, (k) => { saved = k; });
  while (t < minutes * 60000) { const ft = Math.max(16.67, need(SIZES[lv], t / 1000)) + (R() - .5) * .4; if (ft > 1000 / TARGET + .5) slow += ft; t += ft; tune(ft); }
  return { lv, saved, moves, up: moves.filter((m) => m[2] < m[1]).length, down: moves.filter((m) => m[2] > m[1]).length, slow: slow / 1000 }; }
const px = (s) => (s / 1.33) ** 2, show = (r) => `at the end ${Math.round(SIZES[r.lv] * 100)}%, ${r.up} up, ${r.down} down, ${r.slow.toFixed(0)} s too slow`;
let r = drive((s) => 14 * px(s), 20); ok('a fast tablet never leaves full sharpness', !r.moves.length, show(r));
r = drive((s) => 14 * px(s), 5, 4); ok('lowered once, it goes back to full by itself', r.lv === 0 && r.saved === 0 && r.down === 0, show(r)); ok('in less than three minutes', r.moves[r.moves.length - 1][0] < 180, r.moves[r.moves.length - 1][0] + ' s');
r = drive((s, t) => (t > 30 && t < 90 ? 30 : 14) * px(s), 10); ok('slow for a minute, then as sharp as before', r.lv === 0 && r.saved === 0 && r.down > 0, show(r));
r = drive((s) => 26 * px(s), 20); ok('a slower tablet stays at the sharpest size that works', SIZES[r.lv] === 1.16 || SIZES[r.lv] === 1, show(r)); ok('and seldom tries: ' + r.up + ' times in 20 minutes', r.up <= 8 && r.slow < 25); ok('the size kept is the one that works', r.saved === r.lv);
r = drive((s) => 21.7 * px(s), 30); ok('free at one size, too slow at the next: it tries less and less often', r.lv === 1 && r.saved === 1 && r.up >= 2 && r.up <= 9 && r.slow < 25, show(r)); { const u = r.moves.filter((m) => m[2] < m[1]).map((m) => m[0]), g = u.slice(1).map((v, i) => v - u[i]); ok('the waits grow', g.every((v, i) => !i || v > g[i - 1] * .9), g.map(Math.round).join(' ')); ok('each try lasts less than two seconds', r.moves.every((m, i) => m[2] < m[1] || !i || m[0] - r.moves[i - 1][0] < 2)); }
r = drive((s, t) => (t % 130 < 40 ? 27 : 13) * px(s), 30); ok('light and heavy stretches: it does not go up and down at every lap', r.up <= 10, show(r));
r = drive(() => 33.3, 10, 1); ok('saving energy, 30 frames whatever is drawn: the picture is not made softer', r.lv === 1 && r.saved === 1, show(r));
r = drive((s, t) => t < 120 ? 33.3 : 14 * px(s), 10, 2); ok('then no longer saving energy: sharp again', r.lv === 0, show(r));
r = drive((s) => 60 * px(s), 10); ok('a very slow tablet gets all the way to what it can do', 60 * px(SIZES[r.saved]) < 21 || r.saved === SIZES.length - 1, show(r));
// Frames a second measured on the iPad A16 with ?misura (v.24) at 133%, 116%, 100%, 92% and 84%
const IPAD = { faroe: [57.7, 56.7, 57.3, 59, 60], montagna: [47.8, 55, 56.6, 56.4, 56.6], canyon: [49.6, 54.6, 55.6, 56.6, 59.4], bosco: [49.3, 54.5, 55.5, 56.5, 57.9], islanda: [54.5, 57.2, 56.9, 57.1, 58.8] };
for (const k in IPAD) { let n = 0, w = 0, q = 11; const R = () => (q = (q * 16807) % 2147483647) / 2147483647, f = IPAD[k], best = f[0] >= 50 ? 0 : 1; r = drive((s) => { if (n-- <= 0) { n = 80; w = (R() + R() + R() - 1.5) * 3; } return 1000 / (f[Math.min(SIZES.indexOf(s), 4)] + w); }, 20, 2);
  ok('the iPad, ' + k + ': from 100% to ' + Math.round(SIZES[best] * 100) + '% in less than a minute', r.moves[0][0] < 60 && r.saved === best && r.up <= 8, `first up after ${r.moves[0][0]} s, ` + show(r)); }
console.log(bad ? bad + ' wrong' : 'all right'); process.exit(bad ? 1 : 0);
