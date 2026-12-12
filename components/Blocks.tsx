import Link from 'next/link';
import { JsonLd } from '../lib/seo';

/** Building blocks for the inner pages, in the home page's design language. */

export function Section({ id, eyebrow, title, intro, tone = 'cream', children }: {
  id?: string; eyebrow?: string; title: string; intro?: React.ReactNode; tone?: 'cream' | 'dark' | 'card'; children?: React.ReactNode;
}) {
  const hid = id ? `${id}-h` : undefined;
  return (
    <section className={`sect sect--${tone}`} id={id} aria-labelledby={hid}>
      <div className="sect__head">
        {eyebrow && <span className={`eyebrow ${tone === 'dark' ? 'eyebrow--orange' : 'eyebrow--brown'}`}>{eyebrow}</span>}
        <h2 id={hid}>{title}</h2>
        {intro && <p className="sect__intro">{intro}</p>}
      </div>
      {children}
    </section>
  );
}

export function Steps({ items }: { items: { title: string; text: React.ReactNode }[] }) {
  return (
    <ol className="steps">
      {items.map((s, i) => (
        <li key={s.title}>
          <span className="steps__n">{String(i + 1).padStart(2, '0')}</span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function Cards({ items, cols = 3 }: { items: { label?: string; title: string; text: React.ReactNode; href?: string; link?: string }[]; cols?: 2 | 3 | 4 }) {
  return (
    <div className={`cards cards--${cols}`}>
      {items.map((c) => (
        <article key={c.title} className="card">
          {c.label && <span className="card__label">{c.label}</span>}
          <h3>{c.title}</h3>
          <p>{c.text}</p>
          {c.href && <Link className="card__link" href={c.href}>{c.link ?? 'Learn more'} →</Link>}
        </article>
      ))}
    </div>
  );
}

export function Checklist({ items }: { items: { title: string; text: React.ReactNode }[] }) {
  return (
    <ul className="check">
      {items.map((c) => (
        <li key={c.title}>
          <span className="check__box" aria-hidden="true" />
          <div><h3>{c.title}</h3><p>{c.text}</p></div>
        </li>
      ))}
    </ul>
  );
}

export function CtaBand({ title, text, primary, secondary }: { title: string; text?: string; primary: [string, string]; secondary?: [string, string] }) {
  return (
    <section className="ctaband" aria-label={title}>
      <div>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      <div className="ctaband__btns">
        <Link className="btn btn--orange" href={primary[1]}>{primary[0]}</Link>
        {secondary && <Link className="btn btn--ghost" href={secondary[1]}>{secondary[0]}</Link>}
      </div>
    </section>
  );
}

export function Note({ children, tone = 'light' }: { children: React.ReactNode; tone?: 'light' | 'dark' }) {
  return <p className={`note note--${tone}`}>{children}</p>;
}

export function Faq({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.filter((f) => typeof f.a === 'string').map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <div className="faq">
      <JsonLd data={ld} />
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Review slots: real reviews only, from clients who agreed to be quoted. */
export function Reviews({ count = 3 }: { count?: number }) {
  return (
    <div className="cards cards--3">
      {Array.from({ length: count }, (_, i) => (
        <figure key={i} className="card review">
          <span className="review__stars" aria-hidden="true">★★★★★</span>
          <blockquote><mark className="ph">[CLIENT REVIEW {i + 1}: a real quote, used with permission]</mark></blockquote>
          <figcaption><mark className="ph">[FIRST NAME, TOWN]</mark></figcaption>
        </figure>
      ))}
    </div>
  );
}

export function JumpNav({ items }: { items: [string, string][] }) {
  return (
    <nav className="jump" aria-label="On this page">
      {items.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}
    </nav>
  );
}
