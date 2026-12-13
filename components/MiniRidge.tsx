/**
 * Small ridgeline under the menu on inner pages: a miniature echo of the home hero ridges.
 * Ranges are drawn back to front. `dark` fades into a dark first section (listings);
 * `cream` runs from deep green in the back to a cream front range that meets the page.
 */
const W = 1280;
const H = 64;
const tri = (t: number) => 2 * Math.abs((((t % 1) + 1) % 1) - 0.5);
const ridge = (base: number, amp: number, seed: number) => {
  let d = `M0 ${H}`;
  for (let x = 0; x <= W + 5; x += 6) {
    // rolling swell plus straight-sided triangle peaks of uneven size
    const n =
      0.36 * Math.sin(x / 170 + seed) +
      0.18 * Math.sin(x / 73 + seed * 2.3) +
      0.46 * tri(x / 97 + seed * 0.37) * (0.6 + 0.4 * Math.sin(x / 211 + seed * 1.7)) +
      0.2 * tri(x / 31 + seed * 0.71);
    d += `L${x} ${(base - amp * n).toFixed(1)}`;
  }
  return d + `L${W} ${H}Z`;
};
const PATHS = [0, 1, 2, 3, 4].map((i) => ridge(30 + i * 8, 30 - i * 4, i * 1.9 + 0.7));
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
