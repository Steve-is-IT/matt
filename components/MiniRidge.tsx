/**
 * Small ridgeline under the menu on inner pages, drawn like the home hero ridges:
 * stacked ranges, palest and highest at the back, each one lower and darker in front.
 * Same curve as lib/scene.ts RIDGES. Each range is kept below the one behind it so
 * the layers never cross. `dark` ends in the dark first section (listings); `cream`
 * ends in a cream front range that meets the page.
 */
const W = 1280;
const H = 72;
const STEP = 8;
const N = 4;
const curve = (x: number, seed: number) =>
  0.5 * Math.sin(x / 140 + seed) + 0.3 * Math.sin(x / 60 + seed * 2.3) + 0.2 * Math.abs(Math.sin(x / 33 + seed * 1.3));
const TOPS: number[][] = [];
for (let i = 0; i < N; i++) {
  const seed = i * 1.7 + 0.4;
  const row: number[] = [];
  for (let x = 0, k = 0; x <= W; x += STEP, k++) {
    const y = 24 + i * 13 - 14 * curve(x, seed);
    row.push(i ? Math.max(y, TOPS[i - 1][k] + 3) : y);
  }
  TOPS.push(row);
}
const PATHS = TOPS.map((row) => `M0 ${H}` + row.map((y, k) => `L${k * STEP} ${y.toFixed(1)}`).join('') + `L${W} ${H}Z`);
const FILLS = {
  dark: ['#D3E2CC', '#AFCAA3', '#5F8C57', '#243a30'],
  cream: ['#D3E2CC', '#AFCAA3', '#86AC79', '#f1ebdf'],
};

export function MiniRidge({ tone = 'cream' }: { tone?: 'dark' | 'cream' }) {
  return (
    <svg className={`mridge mridge--${tone}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {PATHS.map((d, i) => <path key={i} d={d} fill={FILLS[tone][i]} />)}
    </svg>
  );
}
