'use client';
import { useState } from 'react';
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
const NAV = [
  ['Buy', '#listings'],
  ['Sell', '#about'],
  ['Towns', '#towns'],
  ['Lakes & Land', '#whats-here'],
  ['About', '#about'],
] as const;

export function Hero({ ridges }: { ridges: Fill[] }) {
  const [mode, setMode] = useState<(typeof MODES)[number][0]>('buy');
  const [q, setQ] = useState('');
  const [price, setPrice] = useState(PRICES[0]);
  const [menu, setMenu] = useState(false);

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
        <circle className="hero__sun--m" cx="760" cy="380" r="110" fill="#E3A35C" />
        {ridges.map((r, i) => (
          <path key={i} d={r.d} fill={r.fill} />
        ))}
      </svg>

      <header className="hero__head">
        <a href="#" className="brand" aria-label="Matt Nicholson, RE/MAX Mountain Properties, home">
          <span className="brand__name">Matt Nicholson</span>
          <span className="brand__rule" aria-hidden="true" />
          <span className="brand__firm">RE/MAX Mountain Properties</span>
          <span className="brand__team">THE POLTROCK TEAM</span>
        </a>
        <button className="menu-btn" aria-expanded={menu} aria-controls="site-nav" onClick={() => setMenu((m) => !m)}>
          {menu ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={`nav ${menu ? 'nav--open' : ''}`} aria-label="Main">
          {NAV.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
          <a className="nav__cta" href="#contact" onClick={() => setMenu(false)}>
            Contact Matt
          </a>
        </nav>
      </header>

      <div className="hero__copy">
        <span className="eyebrow eyebrow--brown hero__towns">MURPHY · ANDREWS · HAYESVILLE · ROBBINSVILLE</span>
        <h1>Mountain homes in Western North Carolina.</h1>
        <p className="hero__lede hero__lede--d">
          Lake houses, cabins and land across Cherokee, Clay and Graham counties, with North Georgia and East Tennessee a short drive away.
        </p>
        <p className="hero__lede hero__lede--m">Lake houses, cabins and land around Murphy, Andrews and Hayesville.</p>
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
