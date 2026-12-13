/**
 * Small ridgeline under the menu on inner pages: a miniature echo of the home hero ridges.
 * Ranges are drawn back to front. `dark` fades into a dark first section (listings);
 * `cream` runs from deep green in the back to a cream front range that meets the page.
 */
const W = 1280;
const H = 72;
// Same rolling noise as the home hero ridges (lib/scene.ts RIDGES), with the height scaled down.
const ridge = (base: number, amp: number, seed: number) => {
  let d = `M0 ${H}`;
  for (let x = 0; x <= W; x += 16) {
    const n = 0.5 * Math.sin(x / 230 + seed) + 0.3 * Math.sin(x / 97 + seed * 2.3) + 0.2 * Math.abs(Math.sin(x / 53 + seed * 1.3));
    d += `L${x} ${(base - amp * n).toFixed(1)}`;
  }
  return d + `L${W} ${H}Z`;
};
const PATHS = [0, 1, 2, 3, 4].map((i) => ridge(30 + i * 8, 28 - i * 2, i * 1.7 + 0.4));
const FILLS = {
  dark: ['#d3e2cc', '#a9c49c', '#6f955f', '#3e6a3f', '#243a30'],
  cream: ['#3e6a3f', '#6f955f', '#a9b98e', '#d6dcc0', '#f1ebdf'],
};

export function MiniRidge({ tone = 'cream' }: { tone?: 'dark' | 'cream' }) {
  return (
    <svg className={`mridge mridge--${tone}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {PATHS.map((d, i) => <path key={i} d={d} fill={FILLS[tone][i]} />)}
    </svg>
  );
}
