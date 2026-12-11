// Procedural illustration generators, ported from the design prototype.
// Deterministic (seeded), so they run at build time and ship as static SVG.

const f = (n: number) => n.toFixed(1);
export const rnd = (i: number, s: number) => {
  const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const ny = (x: number, base: number, amp: number, s: number) =>
  base - amp * (0.5 * Math.sin(x / 190 + s) + 0.3 * Math.sin(x / 83 + s * 2.1) + 0.2 * Math.sin(x / 41 + s * 3.7));

function band(fn: (x: number) => number, x0: number, x1: number, bottom: number) {
  let d = `M${x0} ${bottom}`;
  for (let x = x0; x <= x1; x += 10) d += `L${x} ${f(fn(x))}`;
  return d + `L${x1} ${bottom}Z`;
}
function pine(x: number, b: number, h: number) {
  const w = h * 0.46;
  const P: [number, number][] = [[0, 1], [0.3, 0.66], [0.17, 0.66], [0.42, 0.33], [0.25, 0.33], [0.5, 0]];
  const pts = P.map(([dx, dy]) => [x + w * dx, b - h * dy]).concat(
    P.slice().reverse().map(([dx, dy]) => [x - w * dx, b - h * dy])
  );
  return 'M' + pts.map((p) => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z';
}
function trees(fn: (x: number) => number, x0: number, x1: number, sp: number, hMin: number, hMax: number, s: number, excl: [number, number][] = []) {
  let d = '';
  let i = 0;
  for (let x = x0; x <= x1; x += sp * (0.65 + 0.7 * rnd(i, s))) {
    i++;
    if (excl.some(([a, b]) => x > a && x < b)) continue;
    d += pine(x, fn(x) + 8, hMin + (hMax - hMin) * rnd(i + 50, s));
  }
  return d;
}
export function topo(seed: number, centers: [number, number, number, number, number][]) {
  const out: string[] = [];
  centers.forEach(([cx, cy, n, step, sx], ci) => {
    for (let i = 1; i <= n; i++) {
      const r = i * step;
      let d = '';
      for (let k = 0; k <= 60; k++) {
        const a = (k / 60) * Math.PI * 2;
        const rr = r * (1 + 0.17 * Math.sin(3 * a + seed + ci + i * 0.28) + 0.08 * Math.sin(5 * a + seed * 2 - i * 0.21) + 0.04 * Math.sin(7 * a + i));
        d += (k ? 'L' : 'M') + f(cx + rr * Math.cos(a) * sx) + ' ' + f(cy + rr * Math.sin(a));
      }
      out.push(d + 'Z');
    }
  });
  return out;
}

export type Fill = { d: string; fill: string };

/** Hero: 7 layered ridge silhouettes, back to front. */
export const RIDGES: Fill[] = (() => {
  const fills = ['#D3E2CC', '#AFCAA3', '#86AC79', '#5F8C57', '#3E6A3F', '#2A4A2E', '#1F2A1C'];
  const bases = [430, 485, 540, 600, 660, 725, 790];
  return fills.map((fill, i) => {
    const s = i * 1.7 + 0.4;
    const amp = 70 - i * 4;
    let d = 'M0 820';
    for (let x = 0; x <= 1280; x += 16) {
      const n = 0.5 * Math.sin(x / 230 + s) + 0.3 * Math.sin(x / 97 + s * 2.3) + 0.2 * Math.abs(Math.sin(x / 53 + s * 1.3));
      d += `L${x} ${f(bases[i] - amp * n)}`;
    }
    return { d: d + 'L1280 820Z', fill };
  });
})();

export type SceneData = ReturnType<typeof buildScene>;

function buildScene() {
  const f1 = (x: number) => ny(x, 400, 24, 0.7);
  const f2 = (x: number) => ny(x, 495, 28, 2.1);
  const f3 = (x: number) => ny(x, 618, 16, 3.3);
  const f4 = (x: number) => 712 + x * 0.15;
  const fF = () => 898;
  const C1 = '#253620', C2 = '#2B3F25', C3 = '#31492B', C4 = '#385431', CF = '#16231A';
  const lakeTop = (x: number) => 906 + 5 * Math.sin(x / 70) + 3 * Math.sin(x / 23);
  let lake = 'M0 1300';
  let shore = '';
  for (let x = 0; x <= 1280; x += 10) {
    lake += `L${x} ${f(lakeTop(x))}`;
    shore += (x ? 'L' : 'M') + `${x} ${f(lakeTop(x) + 1)}`;
  }
  lake += 'L1280 1300Z';
  const ripples: { d: string; c: string; o: string }[] = [];
  for (let i = 0; i < 80; i++) {
    const y = 930 + rnd(i, 9) * 340, x = rnd(i, 4) * 1240, w = 20 + rnd(i, 7) * 70;
    if (x > 680 && x < 920 && y < 1020) continue;
    if (x > 150 && x < 380 && y > 1096 && y < 1176) continue;
    if (x > 440 && x < 520 && y > 1066 && y < 1090) continue;
    ripples.push({ d: `M${f(x)} ${f(y)}H${f(x + w)}`, c: rnd(i, 2) > 0.8 ? '#E3A35C' : '#C9D2C2', o: f(0.12 + rnd(i, 3) * 0.22) });
  }
  const lt = (x: number) => Math.min(1, Math.max(0, (x - 60) / 480));
  const fhx = (x: number) => 700 - 70 * Math.pow(Math.sin(Math.PI * lt(x)), 0.35);
  const fhb = (x: number) => 700 + 18 * Math.sin(Math.PI * lt(x));
  let hill = 'M60 700';
  for (let x = 65; x <= 540; x += 5) hill += `L${x} ${f(fhx(x))}`;
  for (let x = 535; x >= 60; x -= 5) hill += `L${x} ${f(fhb(x))}`;
  hill += 'Z';
  const hillStripes = [1, 2, 3, 4].map((k) => {
    let d = '';
    for (let x = 130 + k * 14; x <= 480 - k * 14; x += 10) d += (d ? 'L' : 'M') + `${x} ${f(fhx(x) + k * 12)}`;
    return { d, c: k % 2 ? '#80904F' : '#5F6C3B' };
  });
  let fence = '';
  for (let x = 290; x <= 486; x += 22) {
    const y = fhx(x) + 34;
    fence += `M${x} ${f(y)}V${f(y - 13)}`;
  }
  let r1 = '', r2 = '';
  for (let x = 290; x <= 486; x += 10) {
    r1 += (r1 ? 'L' : 'M') + `${x} ${f(fhx(x) + 24)}`;
    r2 += (r2 ? 'L' : 'M') + `${x} ${f(fhx(x) + 29)}`;
  }
  fence += r1 + r2;
  const by0 = fhx(395) + 10;
  const bales = ([[386, by0], [404, by0], [395, by0 - 15]] as [number, number][]).map(([x, y]) => ({ x, y: f(y) }));
  return {
    scene1: [{ d: band(f1, 0, 1280, 1300), fill: C1 }, { d: trees(f1, 0, 1280, 15, 30, 52, 1), fill: C1 }],
    scene2: [{ d: band(f2, 0, 1280, 1300), fill: C2 }, { d: trees(f2, 0, 1280, 19, 46, 74, 2, [[720, 880]]), fill: C2 }],
    scene3: [{ d: band(f3, 0, 1280, 1300), fill: C3 }, { d: trees(f3, 0, 1290, 22, 68, 100, 3, [[40, 640]]), fill: C3 }],
    scene4: [{ d: band(f4, 0, 1280, 1300), fill: C4 }],
    scene5: [{ d: trees(fF, 0, 150, 44, 210, 270, 6), fill: CF }, { d: trees(fF, 1200, 1300, 44, 200, 260, 7), fill: CF }],
    hill, hillStripes, fence, bales, lake, shore, ripples,
  };
}

export const SCENE = buildScene();
