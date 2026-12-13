// Generates alternate gutter backdrops in app/backdrops/ (2560x1440, same framing as
// app/forest.svg). Only the outer ~640px on each side are ever visible next to the
// 1280 frame, so the interesting bits live near the edges. Usage: node scripts/backdrops.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { contours } from 'd3-contour';

const W = 2560, H = 1440;
const OUT = process.argv[2] || new URL('../app/backdrops', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });
const f = (n) => Math.round(n * 10) / 10;
const i0 = (n) => Math.round(n);

function rng(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

// 1D fractal noise, cosine-interpolated, for natural ridge profiles.
function noise1(seed, octaves = 5) {
  const r = rng(seed);
  const tabs = Array.from({ length: octaves }, () => Array.from({ length: 512 }, r));
  return (x) => {
    let v = 0, amp = 1, freq = 1, norm = 0;
    for (let o = 0; o < octaves; o++) {
      const t = tabs[o], X = x * freq, xi = Math.floor(X), fr = X - xi;
      const a = t[((xi % 512) + 512) % 512], b = t[(((xi + 1) % 512) + 512) % 512];
      const k = (1 - Math.cos(fr * Math.PI)) / 2;
      v += amp * (a * (1 - k) + b * k);
      norm += amp; amp *= 0.5; freq *= 2;
    }
    return v / norm - 0.5; // ~ -0.5..0.5
  };
}

function ridgePath({ base, amp, seed, scale = 520, step = 16, bottom = H, flip = false, octaves = 5 }) {
  const n = noise1(seed, octaves);
  const y = (x) => base - amp * 2 * n(x / scale);
  let d = `M0 ${bottom}`;
  for (let x = 0; x <= W; x += step) d += `L${x} ${f(flip ? 2 * base - y(x) + 0 : y(x))}`;
  d += `L${W} ${bottom}Z`;
  return { d, y };
}

const svgWrap = (defs, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">\n<defs>${defs}</defs>\n${body}\n</svg>\n`;

const outputs = {};

/* ---------- 1. Dusk ridgelines (Blue Ridge layers, no trees) ---------- */
{
  const layers = [
    { base: 640, amp: 150, fill: '#8C6A4A', seed: 11, scale: 700 },
    { base: 760, amp: 150, fill: '#6A5A3E', seed: 23, scale: 620 },
    { base: 880, amp: 140, fill: '#4D4A32', seed: 37, scale: 560 },
    { base: 1000, amp: 130, fill: '#37402A', seed: 41, scale: 500 },
    { base: 1130, amp: 120, fill: '#283421', seed: 53, scale: 460 },
    { base: 1270, amp: 100, fill: '#1B2517', seed: 67, scale: 420 },
  ];
  const defs = `<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A2316"/><stop offset=".28" stop-color="#3A3A25"/><stop offset=".45" stop-color="#8A5A35"/><stop offset=".55" stop-color="#D9894A"/><stop offset=".62" stop-color="#E3A35C"/></linearGradient>`
    + `<linearGradient id="h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2B66A" stop-opacity="0"/><stop offset=".6" stop-color="#F2B66A" stop-opacity=".16"/><stop offset="1" stop-color="#F2B66A" stop-opacity="0"/></linearGradient>`;
  let body = `<rect width="${W}" height="${H}" fill="url(#s)"/>`;
  layers.forEach((L, k) => {
    body += `<path fill="${L.fill}" d="${ridgePath(L).d}"/>`;
    // a thin haze band at the foot of each distant ridge sells the depth
    if (k < 4) body += `<rect y="${L.base + 30}" width="${W}" height="140" fill="url(#h)"/>`;
  });
  outputs['dusk-ridges'] = svgWrap(defs, body);
}

/* ---------- 2. Topo map of the tri-state corner ---------- */
{
  const gw = 240, gh = 135, cell = W / gw; // 8px cells
  const r = rng(5);
  // 2D value noise via a lattice + smooth interpolation, several octaves
  const L = 64, lat = Array.from({ length: L * L }, r);
  const v2 = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
    const s = (t) => t * t * (3 - 2 * t);
    const g = (a, b) => lat[(((b % L) + L) % L) * L + (((a % L) + L) % L)];
    const a = g(xi, yi), b = g(xi + 1, yi), c = g(xi, yi + 1), d = g(xi + 1, yi + 1);
    const u = s(fx), w = s(fy);
    return a + (b - a) * u + (c - a) * w + (a - b - c + d) * u * w;
  };
  const vals = new Float64Array(gw * gh);
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
    let v = 0, amp = 1, fr = 1 / 25;
    for (let o = 0; o < 4; o++) { v += amp * v2(i * fr + o * 17, j * fr + o * 9); amp *= 0.5; fr *= 2; }
    vals[j * gw + i] = v;
  }
  const lo = Math.min(...vals), hi = Math.max(...vals);
  const N = 20, th = Array.from({ length: N }, (_, k) => lo + ((k + 0.5) * (hi - lo)) / N);
  const cs = contours().size([gw, gh]).smooth(true).thresholds(th)(Array.from(vals));
  const toPath = (mp) => mp.coordinates.map((poly) => poly.map((ring) => {
    // decimate: keep every other vertex, round to integer px
    if (ring.length < 14) return '';
    const pts = ring.filter((_, k) => k % 3 === 0).map(([x, y]) => [x * cell, y * cell]);
    const mid = (a, b) => [i0((a[0] + b[0]) / 2), i0((a[1] + b[1]) / 2)];
    let cur = mid(pts[0], pts[1]);
    let d = `M${cur[0]} ${cur[1]}`;
    for (let k = 1; k <= pts.length; k++) {
      const p = pts[k % pts.length].map(i0), e = mid(pts[k % pts.length], pts[(k + 1) % pts.length]);
      d += `q${p[0] - cur[0]} ${p[1] - cur[1]} ${e[0] - cur[0]} ${e[1] - cur[1]}`; cur = e;
    }
    return d + 'Z';
  }).join('')).join('');
  let lines = '', index = '';
  cs.forEach((c, k) => { if (k % 5 === 4) index += toPath(c); else lines += toPath(c); });
  // State lines: GA line runs east-west, NC/TN line runs off to the northeast.
  const cx = W / 2, cy = 860;
  const label = (x, y, t, anchor = 'start') => `<text x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
  const defs = `<radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#1A2316" stop-opacity="0"/><stop offset="1" stop-color="#11180F" stop-opacity=".7"/></radialGradient>`;
  const body = `<rect width="${W}" height="${H}" fill="#1C2718"/>`
    + `<path fill="none" stroke="#A9B98E" stroke-opacity=".13" stroke-width="1.4" d="${lines}"/>`
    + `<path fill="none" stroke="#D9894A" stroke-opacity=".30" stroke-width="2" d="${index}"/>`
    + `<g fill="none" stroke="#E3A35C" stroke-opacity=".55" stroke-width="3" stroke-dasharray="18 12">`
    + `<path d="M0 ${cy + 8}L${cx} ${cy}L${W} ${cy - 10}"/><path d="M${cx} ${cy}L${cx + 520} ${cy - 380}L${cx + 900} ${cy - 640}L${W} ${cy - 760}"/></g>`
    + `<g font-family="ui-monospace,Menlo,Consolas,monospace" font-size="22" letter-spacing="7" fill="#F1EBDF" fill-opacity=".38">`
    + label(70, 300, 'TENNESSEE') + label(W - 70, 260, 'TENNESSEE', 'end') + label(W - 70, cy - 40, 'NORTH CAROLINA', 'end')
    + label(70, cy + 60, 'GEORGIA') + label(W - 70, cy + 60, 'GEORGIA', 'end')
    + `<g fill="#D9894A" fill-opacity=".55" font-size="18" letter-spacing="4">${label(70, H - 90, '35°00′N · 84°19′W')}${label(W - 70, H - 90, 'MURPHY, NC · ELEV 1,535′', 'end')}</g>`
    + `</g><rect width="${W}" height="${H}" fill="url(#v)"/>`;
  outputs['topo-corner'] = svgWrap(defs, body);
}

/* ---------- 3. Misty lake ---------- */
{
  const lake = 1040; // waterline
  const layers = [
    { base: 700, amp: 160, fill: '#5E6B4C', seed: 101, scale: 650 },
    { base: 810, amp: 150, fill: '#46563A', seed: 113, scale: 560 },
    { base: 920, amp: 120, fill: '#33442C', seed: 127, scale: 480 },
    { base: 1010, amp: 70, fill: '#24321F', seed: 131, scale: 380 },
  ];
  const defs = `<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A2316"/><stop offset=".35" stop-color="#3E4A33"/><stop offset=".55" stop-color="#A98E64"/><stop offset=".66" stop-color="#E3B27A"/></linearGradient>`
    + `<linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2E3B29"/><stop offset="1" stop-color="#141C12"/></linearGradient>`
    + `<linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F1EBDF" stop-opacity="0"/><stop offset=".5" stop-color="#F1EBDF" stop-opacity=".16"/><stop offset="1" stop-color="#F1EBDF" stop-opacity="0"/></linearGradient>`
    + `<linearGradient id="rf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141C12" stop-opacity=".1"/><stop offset="1" stop-color="#141C12" stop-opacity=".85"/></linearGradient>`;
  let body = `<rect width="${W}" height="${H}" fill="url(#s)"/>`;
  let refl = '';
  layers.forEach((L, k) => {
    const n = noise1(L.seed, 5), y = (x) => L.base - L.amp * 2 * n(x / L.scale);
    let d = `M0 ${lake}`, rd = `M0 ${lake}`;
    for (let x = 0; x <= W; x += 16) { d += `L${x} ${f(Math.min(y(x), lake))}`; rd += `L${x} ${f(Math.max(2 * lake - y(x), lake))}`; }
    d += `L${W} ${lake}Z`; rd += `L${W} ${lake}Z`;
    body += `<path fill="${L.fill}" d="${d}"/>`;
    refl += `<path fill="${L.fill}" fill-opacity=".55" d="${rd}"/>`;
    if (k < 3) body += `<rect y="${L.base - 20}" width="${W}" height="180" fill="url(#m)"/>`;
  });
  body += `<rect y="${lake}" width="${W}" height="${H - lake}" fill="url(#w)"/>${refl}<rect y="${lake}" width="${W}" height="${H - lake}" fill="url(#rf)"/>`;
  // shimmer: short cream strokes on the water, denser near the waterline
  const r = rng(77);
  let sh = '';
  for (let k = 0; k < 220; k++) {
    const t = r() ** 1.8, yy = lake + 8 + t * (H - lake - 20), x = r() * W, len = 20 + r() * 90 * (1 - t * 0.6);
    sh += `M${i0(x)} ${i0(yy)}h${i0(len)}`;
  }
  body += `<path stroke="#F1EBDF" stroke-opacity=".10" stroke-width="2" stroke-linecap="round" d="${sh}"/>`;
  body += `<rect y="${lake - 70}" width="${W}" height="140" fill="url(#m)"/>`;
  outputs['misty-lake'] = svgWrap(defs, body);
}

/* ---------- 4. Starry night, porch lights on the ridges ---------- */
{
  const layers = [
    { base: 930, amp: 140, fill: '#1F2B1C', seed: 201, scale: 620 },
    { base: 1060, amp: 120, fill: '#182215', seed: 211, scale: 520 },
    { base: 1210, amp: 100, fill: '#111910', seed: 223, scale: 440 },
  ];
  const defs = `<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0E140D"/><stop offset=".6" stop-color="#1A2316"/><stop offset=".8" stop-color="#2E3524"/></linearGradient>`
    + `<radialGradient id="mg"><stop offset="0" stop-color="#F1EBDF" stop-opacity=".22"/><stop offset="1" stop-color="#F1EBDF" stop-opacity="0"/></radialGradient>`
    + `<radialGradient id="lg"><stop offset="0" stop-color="#F2B66A" stop-opacity=".9"/><stop offset=".25" stop-color="#F2B66A" stop-opacity=".35"/><stop offset="1" stop-color="#F2B66A" stop-opacity="0"/></radialGradient>`;
  let body = `<rect width="${W}" height="${H}" fill="url(#s)"/>`;
  const r = rng(303);
  let st = '', bright = '';
  let dim = '';
  for (let k = 0; k < 420; k++) { const x = r() * W, y = (r() ** 1.3) * 900; (k % 3 ? dim += `M${i0(x)} ${i0(y)}h0` : st += `M${i0(x)} ${i0(y)}h0`); }
  for (let k = 0; k < 34; k++) { const x = r() * W, y = (r() ** 1.2) * 760; bright += `M${i0(x)} ${i0(y)}h0`; }
  body += `<g stroke="#F1EBDF" stroke-linecap="round"><path stroke-opacity=".3" stroke-width="2" d="${dim}"/><path stroke-opacity=".55" stroke-width="3" d="${st}"/><path stroke-opacity=".9" stroke-width="5" d="${bright}"/></g>`;
  // moon, upper left gutter (visible from ~1440 up)
  const mx = 230, my = 250;
  body += `<circle cx="${mx}" cy="${my}" r="220" fill="url(#mg)"/><circle cx="${mx}" cy="${my}" r="54" fill="#F1EBDF"/>`;
  layers.forEach((L, k) => {
    const { d, y } = ridgePath(L);
    body += `<path fill="${L.fill}" d="${d}"/>`;
    // porch lights: a few warm windows tucked just under the ridgeline
    const lr = rng(400 + k);
    let lights = '';
    const count = [9, 12, 14][k];
    for (let c = 0; c < count; c++) {
      const x = lr() < 0.5 ? lr() * 640 : W - lr() * 640; // keep them in the gutters
      const yy = y(x) + 30 + lr() * (120 + k * 60);
      const s = 1 + k * 0.35;
      lights += `<circle cx="${i0(x)}" cy="${i0(yy)}" r="${f(12 * s)}" fill="url(#lg)" fill-opacity=".8"/><rect x="${f(x - 2 * s)}" y="${f(yy - 1.5 * s)}" width="${f(4 * s)}" height="${f(3 * s)}" fill="#F2B66A"/>`;
    }
    body += lights;
  });
  outputs['starry-night'] = svgWrap(defs, body);
}

for (const [k, svg] of Object.entries(outputs)) {
  writeFileSync(`${OUT}/${k}.svg`, svg);
  console.log(k, svg.length);
}
