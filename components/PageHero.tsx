import Link from 'next/link';
import { RIDGES } from '../lib/scene';
import { Brand, Nav } from './Nav';

/** Header for inner pages: same brand + nav and ridge band as the home hero, the page title, a short lede and at most two actions. */
export function PageHero({ eyebrow, title, lede, actions, children, aside }: {
  eyebrow: string; title: string; lede?: React.ReactNode; actions?: [string, string][]; children?: React.ReactNode; aside?: React.ReactNode;
}) {
  const copy = (
    <div className="phero__copy">
      <span className="eyebrow eyebrow--brown">{eyebrow}</span>
      <h1 id="page-h">{title}</h1>
      {lede && <p className="phero__lede">{lede}</p>}
      {actions && actions.length > 0 && (
        <div className="phero__actions">
          {actions.map(([label, href], i) => {
            const cls = i === 0 ? 'btn btn--ink' : 'btn btn--line';
            return href.startsWith('/') ? <Link key={href} className={cls} href={href}>{label}</Link> : <a key={href} className={cls} href={href}>{label}</a>;
          })}
        </div>
      )}
      {children}
    </div>
  );
  return (
    <section className={`phero ${aside ? 'phero--aside' : ''}`} aria-labelledby="page-h">
      <svg className="phero__art" viewBox="0 400 1280 420" preserveAspectRatio="none" aria-hidden="true">
        {RIDGES.map((r, i) => <path key={i} d={r.d} fill={r.fill} />)}
      </svg>
      <header className="hero__head">
        <Brand />
        <Nav />
      </header>
      {aside ? (
        <div className="phero__grid">
          {copy}
          <div className="phero__aside">{aside}</div>
        </div>
      ) : copy}
    </section>
  );
}
