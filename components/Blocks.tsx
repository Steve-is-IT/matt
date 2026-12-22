import Link from 'next/link';
import { JsonLd } from '../lib/seo';
import { SITE } from '../lib/site';
import { ContactForm } from './ContactForm';
import { RIDGES } from '../lib/scene';

/**
 * Building blocks for the inner pages. One system, used the same way everywhere:
 * - Section: heading on the left, content on the right (or full width with `wide`), divided by a hairline.
 * - Rows: a ruled list (steps, checklists, promises). No boxes.
 * - Faq: a ruled accordion.
 * - Closer: the one call to action at the bottom of a page, with the contact form.
 */

export function Section({ id, eyebrow, title, intro, action, wide, dark, h1, children }: {
  h1?: boolean; id?: string; eyebrow?: string; title: string; intro?: React.ReactNode; action?: [string, string]; wide?: boolean; dark?: boolean; children?: React.ReactNode;
}) {
  const hid = id ? `${id}-h` : undefined;
  return (
    <section className={`ix ${wide ? 'ix--wide' : ''} ${dark ? 'ix--dark' : ''} ${h1 ? 'ix--top' : ''}`} id={id} aria-labelledby={hid}>
      <div className="ix__head">
        {eyebrow && <span className="ix__eyebrow">{eyebrow}</span>}
        {h1 ? <h1 id={hid}>{title}</h1> : <h2 id={hid}>{title}</h2>}
        {intro && <p className="ix__intro">{intro}</p>}
        {action && <a className="btn btn--orange ix__action" href={action[1]}>{action[0]}</a>}
      </div>
      <div className="ix__body">{children}</div>
    </section>
  );
}

/** Ruled list. `numbered` shows 01, 02…; `cols={2}` for short items. */
export function Rows({ items, numbered, cols = 1 }: { items: { title: string; text: React.ReactNode }[]; numbered?: boolean; cols?: 1 | 2 }) {
  const Tag = numbered ? 'ol' : 'ul';
  return (
    <Tag className={`rows rows--${cols} ${numbered ? 'rows--num' : ''}`}>
      {items.map((r, i) => (
        <li key={r.title}>
          {numbered && <span className="rows__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>}
          <div>
            <h3>{r.title}</h3>
            <p>{r.text}</p>
          </div>
        </li>
      ))}
    </Tag>
  );
}

export function Faq({ items }: { items: { q: string; a: React.ReactNode }[] }) {
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.filter((f) => typeof f.a === 'string').map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <div className="qa">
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

const tel = (s: string | null) => (s ? s.replace(/[^\d+]/g, '') : '');

/** The single call to action at the end of an inner page: a short pitch, call/text, the contact form and a few next links. */
export function Closer({ title, text, source, mode = 'message', placeholder, topics, links = [], listen }: {
  listen?: boolean; title: string; text?: string; source: string; mode?: 'message' | 'value'; placeholder?: string; topics?: string[]; links?: [string, string][];
}) {
  const t = tel(SITE.agentPhone);
  return (
    <section className="closer" aria-labelledby="closer-h">
      <svg className="closer__art" viewBox="0 400 1280 420" preserveAspectRatio="none" aria-hidden="true">
        {RIDGES.map((r, i) => <path key={i} d={r.d} fill={r.fill} />)}
      </svg>
      <div className="closer__pitch">
        <span className="ix__eyebrow">TALK TO MATT</span>
        <h2 id="closer-h">{title}</h2>
        {text && <p>{text}</p>}
        {t && (
          <div className="closer__call">
            <a className="btn btn--orange" href={`tel:${t}`}>Call {SITE.agentPhone}</a>
            <a className="btn btn--ghost" href={`sms:${t}`}>Text Matt</a>
          </div>
        )}
        {links.length > 0 && (
          <nav className="closer__links" aria-label="Keep exploring">
            {links.map(([label, href]) => <Link key={href} href={href}>{label} <span aria-hidden="true">→</span></Link>)}
          </nav>
        )}
      </div>
      <ContactForm listen={listen} source={source} mode={mode} placeholder={placeholder} topics={topics} heading={mode === 'value' ? 'Request a value' : 'Send Matt a message'} className="contact contact--card closer__form" />
    </section>
  );
}

/** Slim end-of-page link band (used where the page already has a form, e.g. articles). */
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
