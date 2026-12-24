// Dessine la carte de Runeterra : côtes et frontières sont calculées sur une grille, puis lissées. Tracé original.
import { writeFileSync } from 'node:fs';
const W = 1000, H = 640, S = 4;
const nx = W / S, ny = H / S;
const rnd = (x, y, s) => { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const ease = (t) => t * t * (3 - 2 * t);
const noise = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), u = ease(x - i), v = ease(y - j); return (rnd(i, j, s) * (1 - u) + rnd(i + 1, j, s) * u) * (1 - v) + (rnd(i, j + 1, s) * (1 - u) + rnd(i + 1, j + 1, s) * u) * v; };
const fbm = (x, y, s) => (noise(x, y, s) * 0.55 + noise(x * 2.1, y * 2.1, s + 1) * 0.28 + noise(x * 4.3, y * 4.3, s + 2) * 0.17 - 0.5) * 2;
const VALORAN = [[100,120],[180,62],[320,44],[450,58],[545,86],[600,140],[655,190],[668,262],[620,312],[568,330],[556,372],[560,412],[492,412],[478,366],[428,352],[380,372],[318,350],[250,368],[176,338],[130,286],[112,222],[84,170]];
const SUD = [[492,404],[560,404],[604,414],[664,420],[722,452],[742,506],[712,556],[650,596],[560,610],[470,604],[390,614],[304,596],[250,552],[232,492],[262,438],[340,418],[420,424]];
const IONIA = [[772,86],[834,74],[884,128],[866,190],[900,242],[852,298],[800,286],[782,222],[746,170]];
const ISLES = [[912,112,30,'Ionia'],[934,300,24,'Ionia'],[722,104,14,'Ionia'],[752,312,18,'Ionia'],[942,196,14,'Ionia'],[816,398,36,'Bilgewater'],[868,426,22,'Bilgewater'],[782,440,15,'Bilgewater'],[852,372,11,'Bilgewater'],[902,512,48,'Îles Obscures'],[846,546,20,'Îles Obscures'],[956,568,18,'Îles Obscures'],[890,584,12,'Îles Obscures'],[92,436,42,'Bandle'],[146,476,13,'Bandle'],[52,92,20,'Freljord'],[636,66,20,'Freljord'],[680,96,10,'Freljord'],[182,560,14,'Targon'],[742,590,12,'Le Néant']];
const SEEDS = [[190,120,'Freljord'],[330,95,'Freljord'],[480,110,'Freljord'],[560,110,'Freljord'],[180,240,'Demacia'],[250,300,'Demacia'],[290,240,'Demacia'],[430,215,'Noxus'],[540,220,'Noxus'],[610,250,'Noxus'],[400,300,'Noxus'],[500,290,'Noxus'],[522,356,'Piltover'],[526,404,'Zaun'],[290,470,'Targon'],[290,550,'Targon'],[410,480,'Shurima'],[460,560,'Shurima'],[540,490,'Shurima'],[570,560,'Shurima'],[655,452,'Ixtal'],[700,470,'Ixtal'],[670,560,'Le Néant'],[705,540,'Le Néant']];
const WEIGHT = { Piltover: 1.15, Zaun: 1.05 };
/** Distance signée à un polygone : positive à l'intérieur. */
const sd = (poly, x, y) => { let d = 1e9, inside = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [ax, ay] = poly[j], [bx, by] = poly[i]; const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2))); d = Math.min(d, Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay))); if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) inside = !inside; } return inside ? d : -d; };
const grid = Array.from({ length: ny + 1 }, (_, j) => Array.from({ length: nx + 1 }, (_, i) => {
  const x = i * S + S / 2, y = j * S + S / 2;
  if (x < 14 || y < 14 || x > W - 14 || y > H - 14) return '';
  const wob = fbm(x / 46, y / 46, 5) * 21;
  for (const [cx, cy, r, id] of ISLES) if (r - Math.hypot(x - cx, (y - cy) * 1.15) + fbm(x / 20, y / 20, 9) * r * 0.55 > 0) return id;
  if (sd(IONIA, x, y) + wob * 0.8 > 0) return 'Ionia';
  if (Math.max(sd(VALORAN, x, y), sd(SUD, x, y)) + (y > 340 && y < 425 && x > 480 && x < 570 ? wob * 0.3 : wob) < 0) return '';
  const wx = x + fbm(x / 38, y / 38, 21) * 24, wy = y + fbm(x / 38, y / 38, 33) * 24;
  let best = ['', 1e9];
  for (const [sx, sy, id] of SEEDS) { const d = Math.hypot(wx - sx, wy - sy) * (WEIGHT[id] ?? 1); if (d < best[1]) best = [id, d]; }
  return best[0];
}));
const at = (i, j) => grid[j]?.[i] ?? '';
/** Contours fermés des cases qui vérifient un test, dans le sens horaire. */
function loops(test) {
  const next = new Map();
  const add = (a, b) => { const k = a.join(); if (!next.has(k)) next.set(k, []); next.get(k).push(b); };
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) if (test(at(i, j))) {
    if (!test(at(i, j - 1))) add([i, j], [i + 1, j]);
    if (!test(at(i + 1, j))) add([i + 1, j], [i + 1, j + 1]);
    if (!test(at(i, j + 1))) add([i + 1, j + 1], [i, j + 1]);
    if (!test(at(i - 1, j))) add([i, j + 1], [i, j]);
  }
  const out = [];
  while (next.size) {
    const start = next.keys().next().value;
    const loop = [];
    let k = start;
    do { const list = next.get(k); const p = list.pop(); if (!list.length) next.delete(k); loop.push(k.split(',').map((v) => v * S)); k = p.join(); } while (k !== start && next.has(k));
    if (loop.length >= 14) out.push(loop);
  }
  return out;
}
const smooth = (p, n = 3) => { for (; n--;) p = p.map((q, i) => { const a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length]; return [(a[0] + 2 * q[0] + b[0]) / 4, (a[1] + 2 * q[1] + b[1]) / 4]; }); return p; };
const path = (test) => loops(test).map((l) => { const s = smooth(l); return `M${s.filter((_, i) => i % 2 === 0 || s.length < 40).map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}Z`; }).join('');
const ids = [...new Set([...SEEDS.map((s) => s[2]), ...ISLES.map((s) => s[3]), 'Ionia'])];
writeFileSync('src/data/runeterra.json', JSON.stringify({ coast: path((c) => !!c), zones: Object.fromEntries(ids.map((id) => [id, path((c) => c === id)])) }));
console.log(ids.join(', '));
