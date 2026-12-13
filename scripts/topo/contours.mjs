import { readFileSync, writeFileSync } from 'node:fs';
import { contours } from 'd3-contour';
import { mesh, feature } from 'topojson-client';
const W = 2560, H = 2072, GW = 640, GH = 518, cell = W / GW;
const [x0, y0, BW, BH, T] = readFileSync('bbox.txt', 'utf8').split(' ').map(Number);
const raw = new Float32Array(readFileSync('grid.f32').buffer.slice(0));
const ft = Array.from(raw, (m) => Math.max(m, 150) * 3.28084);
const mx = (lon) => (lon + 180) / 360 * T;
const my = (lat) => { const s = Math.sin(lat * Math.PI / 180); return (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * T; };
const P = ([lon, lat]) => [(mx(lon) - x0) / BW * W, (my(lat) - y0) / BH * H];
const i0 = Math.round;
const STEP = +process.argv[2] || 200, MINLEN = +process.argv[3] || 16, DEC = +process.argv[4] || 2;
const th = []; for (let e = 1000 - STEP * 1; e < 6800; e += STEP) th.push(e);
const cs = contours().size([GW, GH]).smooth(true).thresholds(th)(ft);
const vis = (x) => x < 780 || x > 1780; // the 1280 page always covers the middle
function runPath(pts, closed) {
  if (pts.length < 3) return '';
  const mid = (a, b) => [i0((a[0] + b[0]) / 2), i0((a[1] + b[1]) / 2)];
  const n = pts.length;
  let cur = closed ? mid(pts[0], pts[1]) : pts[0].map(i0);
  let d = `M${cur[0]} ${cur[1]}`;
  const last = closed ? n : n - 1;
  for (let k = 1; k < last; k++) {
    const p = pts[k % n].map(i0), e = mid(pts[k % n], pts[(k + 1) % n]);
    d += `q${p[0] - cur[0]} ${p[1] - cur[1]} ${e[0] - cur[0]} ${e[1] - cur[1]}`; cur = e;
  }
  if (closed) { const p = pts[0].map(i0), e = mid(pts[0], pts[1]); d += `q${p[0] - cur[0]} ${p[1] - cur[1]} ${e[0] - cur[0]} ${e[1] - cur[1]}`; }
  else { const p = pts[n - 1].map(i0); d += `l${p[0] - cur[0]} ${p[1] - cur[1]}`; }
  return d;
}
function ringPath(ring) {
  if (ring.length < MINLEN) return '';
  const pts = ring.filter((_, k) => k % DEC === 0).map(([x, y]) => [x * cell, y * cell]);
  if (pts.length < 4) return '';
  if (pts.every((p) => vis(p[0]))) return runPath(pts, true);
  let d = '', run = [];
  for (const p of pts) { if (vis(p[0])) run.push(p); else { d += runPath(run, false); run = []; } }
  return d + runPath(run, false);
}
let tint = '';
const cg = []; for (let j = 0; j < GH / 4; j++) for (let i = 0; i < GW / 4; i++) { let a = 0; for (let v = 0; v < 4; v++) for (let u = 0; u < 4; u++) a += ft[(j * 4 + v) * GW + i * 4 + u]; cg.push(a / 16); }
const tcs = contours().size([GW / 4, GH / 4]).smooth(true).thresholds([2000, 2750, 3500, 4250, 5000])(cg);
for (const c of tcs) tint += `<path fill="#A9B98E" fill-opacity=".04" d="${c.coordinates.map((poly) => poly.map((r) => r.length < 8 ? '' : 'M' + r.filter((_, k) => k % 2 === 0).map(([x, y]) => `${i0(x * cell * 4)} ${i0(y * cell * 4)}`).join('L') + 'z').join('')).join('')}"/>`;
let minor = '', index = '';
cs.forEach((c) => {
  const d = c.coordinates.map((poly) => poly.map(ringPath).join('')).join('');
  if (c.value % 1000 === 0) index += d; else minor += d;
});
// state borders
const us = JSON.parse(readFileSync(new URL('../../node_modules/us-atlas/states-10m.json', import.meta.url), 'utf8'));
const ids = new Set(['37', '13', '47', '45']);
const m = mesh(us, us.objects.states, (a, b) => a !== b && ids.has(a.id) && ids.has(b.id));
let border = '';
for (const line of m.coordinates) {
  const pts = line.map(P);
  if (pts.length > 1 && pts.some(([x, y], k) => k && (Math.min(x, pts[k - 1][0]) < W && Math.max(x, pts[k - 1][0]) > 0) && (Math.min(y, pts[k - 1][1]) < H && Math.max(y, pts[k - 1][1]) > 0))) border += 'M' + pts.map(([x, y]) => `${i0(x)} ${i0(y)}`).join('L');
}
// highest point in each outer gutter band (x < 560 or x > 2000), for elevation labels
const peak = (fx, j0 = 40, j1 = GH - 40) => { let best = [0, 0, -1]; for (let j = j0; j < j1; j++) for (let i = 0; i < GW; i++) { const x = i * cell; if (!fx(x)) continue; const v = ft[j * GW + i]; if (v > best[2]) best = [x, j * cell, v]; } return best; };
const hh = GH >> 1; const pk = [peak((x) => x > 60 && x < 290, 30, hh), peak((x) => x > 60 && x < 290, hh, GH - 30), peak((x) => x > 2250 && x < 2430, 30, hh), peak((x) => x > 2250 && x < 2430, hh, GH - 30)];
const tri = (x, y) => `M${i0(x)} ${i0(y - 7)}l7 12h-14z`;
const lab = (x, y, t, a = 'start', cls = '') => `<text x="${i0(x)}" y="${i0(y)}" text-anchor="${a}"${cls}>${t}</text>`;
const [, ly] = P([0, 35.16]), [, gy] = P([0, 34.89]), lx = 44, gx = 44, nx = W - 44, ny = ly, g2x = W - 44, g2y = gy, sy = -999;
// graticule ticks every 0.25 deg along the edges, like a quad sheet
let ticks = '', tl = '';
for (let lon = -85.5; lon <= -82.5; lon += 0.125) { const [x] = P([lon, 35]); if (x < 0 || x > W) continue; ticks += `M${i0(x)} 0v14M${i0(x)} ${H}v-14`; }
for (let lat = 34.25; lat <= 36; lat += 0.125) { const [, y] = P([-84, lat]); if (y < 0 || y > H) continue; ticks += `M0 ${i0(y)}h14M${W} ${i0(y)}h-14`; if (Math.abs((lat*4) % 1) < 1e-6) { tl += lab(22, y - 6, lat.toFixed(2) + '°N', 'start', ' class="t"') + lab(W - 22, y - 6, lat.toFixed(2) + '°N', 'end', ' class="t"'); } }
const fmt = (n) => Math.round(n / 10) * 10;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">
<defs><radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#1A2316" stop-opacity="0"/><stop offset="1" stop-color="#10170E" stop-opacity=".65"/></radialGradient>
<style>text{font-family:ui-monospace,Menlo,Consolas,monospace;fill:#F1EBDF;fill-opacity:.42;font-size:20px;letter-spacing:5px}.t{font-size:15px;letter-spacing:2px;fill:#D9894A;fill-opacity:.6}.e{font-size:16px;letter-spacing:2px;fill-opacity:.55}</style></defs>
<rect width="${W}" height="${H}" fill="#1B2617"/>
${tint}
<path fill="none" stroke="#A9B98E" stroke-opacity=".2" stroke-width="1.3" d="${minor}"/>
<path fill="none" stroke="#D9894A" stroke-opacity=".32" stroke-width="2" d="${index}"/>
<path fill="none" stroke="#1C2718" stroke-width="9" d="${border}"/>
<path fill="none" stroke="#E3A35C" stroke-opacity=".7" stroke-width="2.6" stroke-dasharray="16 10" d="${border}"/>
<path stroke="#D9894A" stroke-opacity=".5" stroke-width="2" d="${ticks}"/>
${tl}
${lab(lx, ly, 'TENNESSEE')}${lab(gx, gy, 'GEORGIA')}${lab(nx, ny, 'NORTH CAROLINA', 'end')}${lab(g2x, g2y, 'GEORGIA', 'end')}
${pk.map(([x, y, v]) => `<path fill="#E3A35C" fill-opacity=".8" d="${tri(x, y)}"/>` + lab(x + 14, y + 5, fmt(v).toLocaleString('en-US') + '′', 'start', ' class="e"')).join('')}
${lab(40, H - 40, 'CONTOUR INTERVAL ' + STEP + ' FT', 'start', ' class="t"')}${lab(W - 40, H - 40, 'MURPHY, NC · 35.09°N 84.03°W', 'end', ' class="t"')}
<rect width="${W}" height="${H}" fill="url(#v)"/>
</svg>
`;
writeFileSync('topo-corner.svg', svg);
console.log(svg.length, pk);
