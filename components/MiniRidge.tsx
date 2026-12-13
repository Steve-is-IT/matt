/**
 * Small ridgeline under the menu on inner pages: a true miniature of the home hero mountains.
 * It uses the hero's own ridge formula, bases, heights and colours (lib/scene.ts RIDGES),
 * at the hero's full width (same broad swells in the same places) with the height scaled down.
 * The front range is cream on cream pages and the dark listings green on dark pages.
 */
const W = 1280;
const H = 100;
const SY = 0.35; // the hero's hills keep their full width; only their height is scaled
const Y0 = 360; // hero y at the top of the band
const HERO_FILLS = ['#D3E2CC', '#AFCAA3', '#86AC79', '#5F8C57'];
const HERO_BASES = [430, 485, 540, 600];
const FRONT = { cream: '#f1ebdf', dark: '#243a30' };

const PATHS = HERO_BASES.map((base, i) => {
  const s = i * 1.7 + 0.4;
  const amp = 70 - i * 4;
  let d = `M0 ${H}`;
  for (let X = 0; X <= W; X += 5) {
    const x = X;
    const n = 0.5 * Math.sin(x / 230 + s) + 0.3 * Math.sin(x / 97 + s * 2.3) + 0.2 * Math.abs(Math.sin(x / 53 + s * 1.3));
    d += `L${X} ${((base - amp * n - Y0) * SY).toFixed(1)}`;
  }
  return d + `L${W} ${H}Z`;
});

export function MiniRidge({ tone = 'cream' }: { tone?: 'dark' | 'cream' }) {
  const last = PATHS.length - 1;
  return (
    <svg className={`mridge mridge--${tone}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {PATHS.map((d, i) => <path key={i} d={d} fill={i === last ? FRONT[tone] : HERO_FILLS[i]} />)}
    </svg>
  );
}
