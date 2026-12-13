'use client';
import { useState } from 'react';
import { Brand, Nav } from './Nav';
import { COPY } from '../lib/copy';
import { SITE } from '../lib/site';
import type { Fill } from '../lib/scene';
import { runListingSearch, askMatt } from '../lib/listings/bus';
import { PRICE_BANDS } from '../lib/listings/search';
import type { ListingQuery } from '../lib/listings';

const MODES = [
  ['buy', 'Buy a home'],
  ['land', 'Land'],
  ['value', "What's my home worth?"],
] as const;
const PRICES = PRICE_BANDS.map((b) => b.label);


export function Hero({ ridges }: { ridges: Fill[] }) {
  const [mode, setMode] = useState<(typeof MODES)[number][0]>('buy');
  const [q, setQ] = useState('');
  const [price, setPrice] = useState(PRICES[0]);

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    const text = q.trim();
    if (mode === 'value') {
      askMatt(`I'd like a home value estimate${text ? ` for ${text}` : ''}.`);
      return;
    }
    const band = PRICE_BANDS.find((b) => b.label === price)!;
    runListingSearch({ text: text || undefined, cat: mode === 'land' ? 'land' : 'all', minPrice: band.min, maxPrice: band.max });
  };
  const chip = (query: ListingQuery) => (e: React.MouseEvent) => { e.preventDefault(); runListingSearch(query); };
  const CHIPS: [string, ListingQuery][] = [['Lakefront', { cat: 'lake' }], ['Mountain views', { feature: 'views' }], ['5+ acres', { minAcres: 5 }]];

  return (
    <section className="hero" aria-label="Introduction">
      <svg className="hero__art" viewBox="0 0 1280 820" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <g className="hero__sun--d">
          <circle cx="990" cy="350" r="170" fill="#E9A866" opacity=".12" />
          <circle cx="990" cy="350" r="96" fill="#E3A35C" />
        </g>
        <circle className="hero__sun--m" cx="800" cy="455" r="100" fill="#E3A35C" />
        {ridges.map((r, i) => (
          <path key={i} d={r.d} fill={r.fill} />
        ))}
      </svg>

      <header className="hero__head">
        <Brand />
        <Nav />
      </header>

      <div className="hero__copy">
        <div className="hero__kicker">
          {SITE.slogan && (
            <a className="slogan" href={SITE.agentPhone ? `tel:${SITE.agentPhone.replace(/\D/g, '')}` : '/contact/'}>
              <span className="slogan__dots" aria-hidden="true"><i /><i /><i /></span>
              <strong>{SITE.slogan}</strong>
              {SITE.agentPhone && <span className="slogan__phone">{SITE.agentPhone}</span>}
            </a>
          )}
          <span className="eyebrow eyebrow--brown hero__towns">{COPY.home.eyebrow}</span>
        </div>
        <h1>{COPY.home.title}</h1>
        <p className="hero__lede hero__lede--d">{COPY.home.lede}</p>
        <p className="hero__lede hero__lede--m">{COPY.home.ledeMobile || COPY.home.lede}</p>
      </div>

      <div className="hero__bottom">
        <form className="search" onSubmit={search} role="search">
          <div className="search__tabs" role="tablist" aria-label="Search type">
            {MODES.map(([k, label]) => (
              <button type="button" role="tab" aria-selected={mode === k} key={k} className={mode === k ? 'is-on' : ''} onClick={() => setMode(k)}>
                {label}
              </button>
            ))}
          </div>
          <div className="search__row">
            <label className="sr-only" htmlFor="hero-q">
              {mode === 'value' ? 'Your home address' : 'Town, lake, or ZIP code'}
            </label>
            <input
              id="hero-q"
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={mode === 'value' ? 'Your home address' : 'Town, lake, or ZIP code'}
            />
            <label className="sr-only" htmlFor="hero-price">Price range</label>
            <select id="hero-price" className="search__price" hidden={mode === 'value'} value={price} onChange={(e) => setPrice(e.target.value)}>
              {PRICES.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
            <button type="submit" className="search__go">
              {mode === 'value' ? 'Get value' : 'Search'}
            </button>
          </div>
        </form>
        <div className="hero__aside">
          <div className="hero__chips">
            {CHIPS.map(([c, query]) => (
              <button key={c} type="button" className="chip-glass" onClick={chip(query)}>
                {c}
              </button>
            ))}
          </div>
          <span className="hero__caption">SNOWBIRD MOUNTAINS · GRAHAM CO., NC · 5,000 FT</span>
        </div>
      </div>
    </section>
  );
}
