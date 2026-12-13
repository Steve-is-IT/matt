// Generates app/forest.svg: the quiet layered treeline shown in the side
// gutters on wide screens. Deterministic, so re-running gives the same file.
// Usage: node scripts/forest.mjs
import { writeFileSync } from 'node:fs';

const W = 2560, H = 1440;
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

// Back to front: lighter (more distant) to darker, all low contrast against the sky.
const LAYERS = [
  { base: 700, amp: 120, fill: '#33442C', step: 15, h: [18, 34] },
  { base: 830, amp: 110, fill: '#2C3C26', step: 17, h: [24, 44] },
  { base: 960, amp: 100, fill: '#253421', step: 20, h: [30, 56] },
  { base: 1100, amp: 90, fill: '#1F2C1C', step: 24, h: [40, 72] },
  { base: 1250, amp: 70, fill: '#192417', step: 30, h: [56, 96] },
];

const f = (n) => Math.round(n * 10) / 10;

function ridge(L, i) {
  const p = [rnd() * 6, rnd() * 6, rnd() * 6];
  const y = (x) =>
    L.base +
    L.amp * (0.55 * Math.sin(x / 420 + p[0]) + 0.3 * Math.sin(x / 190 + p[1]) + 0.15 * Math.sin(x / 75 + p[2]));
  // Ground: ridge line down to the bottom edge.
  let d = `M0 ${H}`;
  for (let x = 0; x <= W; x += 20) d += `L${x} ${f(y(x))}`;
  d += `L${W} ${H}Z`;
  // Conifers along the ridge: two-tier triangles, same fill, same winding.
  for (let x = -10; x < W + 10; x += L.step * (0.6 + rnd() * 0.8)) {
    const h = L.h[0] + rnd() * (L.h[1] - L.h[0]);
    const w = h * (0.32 + rnd() * 0.08);
    const by = y(x) + 6;
    const top = by - h;
    d += `M${f(x - w)} ${f(by)}L${f(x)} ${f(top)}L${f(x + w)} ${f(by)}Z`;
    d += `M${f(x - w * 0.75)} ${f(by - h * 0.4)}L${f(x)} ${f(top - h * 0.08)}L${f(x + w * 0.75)} ${f(by - h * 0.4)}Z`;
  }
  return `<path fill="${L.fill}" d="${d}"/>`;
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A2316"/><stop offset=".55" stop-color="#2A3824"/><stop offset="1" stop-color="#34452D"/></linearGradient>
<radialGradient id="g" cx=".5" cy=".52" r=".5"><stop offset="0" stop-color="#E3A35C" stop-opacity=".10"/><stop offset="1" stop-color="#E3A35C" stop-opacity="0"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#s)"/>
<rect width="${W}" height="${H}" fill="url(#g)"/>
${LAYERS.map(ridge).join('\n')}
</svg>
`;


const paths = LAYERS.map(ridge);
const head = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">`;
const sky = svg.split('\n').slice(0, 5).join('\n') + '\n</svg>\n';
const dir = new URL('../app/backdrops', import.meta.url).pathname;
writeFileSync(dir + '/par-sky.svg', sky);
writeFileSync(dir + '/par-back.svg', head + paths.slice(0, 2).join('') + '</svg>');
writeFileSync(dir + '/par-mid.svg', head + paths.slice(2, 4).join('') + '</svg>');
writeFileSync(dir + '/par-front.svg', head + paths[4] + '</svg>');
