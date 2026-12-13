/**
 * Small ridgeline under the menu on inner pages: a miniature echo of the home hero ridges.
 * `dark` fades into a dark first section (listings); `cream` into a cream one.
 */
const W = 1280;
const H = 56;
const ridge = (base: number, amp: number, seed: number) => {
  let d = `M0 ${H}`;
  for (let x = 0; x <= W; x += 8) {
    const n = 0.5 * Math.sin(x / 160 + seed) + 0.3 * Math.sin(x / 67 + seed * 2.3) + 0.2 * Math.abs(Math.sin(x / 31 + seed * 1.3));
    d += `L${x} ${(base - amp * n).toFixed(1)}`;
  }
  return d + `L${W} ${H}Z`;
};
const PATHS = [0, 1, 2, 3].map((i) => ridge(22 + i * 10, 16 - i * 2, i * 1.9 + 0.7));
const FILLS = {
  dark: ['#d3e2cc', '#86ac79', '#3e6a3f', '#243a30'],
  cream: ['#ebe3d2', '#e3d8c1', '#dccfb4', '#f1ebdf'],
};

export function MiniRidge({ tone = 'cream' }: { tone?: 'dark' | 'cream' }) {
  return (
    <svg className={`mridge mridge--${tone}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      {PATHS.map((d, i) => <path key={i} d={d} fill={FILLS[tone][i]} />)}
    </svg>
  );
}
