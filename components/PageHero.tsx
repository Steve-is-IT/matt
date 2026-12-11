import { RIDGES } from '../lib/scene';
import { Brand, Nav } from './Nav';

/** Header for inner pages: same brand + nav as the home hero, a short ridge band, then the page title. */
export function PageHero({ eyebrow, title, lede, children }: { eyebrow: string; title: string; lede?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="phero" aria-labelledby="page-h">
      <svg className="phero__art" viewBox="0 400 1280 420" preserveAspectRatio="none" aria-hidden="true">
        
        {RIDGES.map((r, i) => <path key={i} d={r.d} fill={r.fill} />)}
      </svg>
      <header className="hero__head">
        <Brand />
        <Nav />
      </header>
      <div className="phero__copy">
        <span className="eyebrow eyebrow--brown">{eyebrow}</span>
        <h1 id="page-h">{title}</h1>
        {lede && <p className="phero__lede">{lede}</p>}
        {children}
      </div>
    </section>
  );
}
