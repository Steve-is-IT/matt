'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Brand, Nav } from './Nav';
import { Landmarks } from './Landmarks';
import { COPY } from '../lib/copy';
import type { Fill } from '../lib/scene';
import { runListingSearch, openForm } from '../lib/listings/bus';
import { PRICE_BANDS } from '../lib/listings/search';

const MODES = [
  ['buy', 'Buy a home'],
  ['land', 'Land'],
  ['value', "What's my home worth?"],
] as const;
const PRICES = PRICE_BANDS.map((b) => b.label);
/**
 * How much of the desktop sun the front ridge hides, as a share of its height (0 = sits on the ridge line, 0.1 = bottom 10% hidden).
 * The ridge top behind the sun is at about y 461 in the 1280×820 scene; the sun is drawn at y 350 with radius 96, then moved down by SUN_DY.
 */
const SUN_COVER = 0.1;
const SUN_DY = Math.round(461 - 96 + 2 * 96 * SUN_COVER - 350);


export function Hero({ ridges }: { ridges: Fill[] }) {
  const [mode, setMode] = useState<(typeof MODES)[number][0]>('buy');
  const [q, setQ] = useState('');
  const [price, setPrice] = useState(PRICES[0]);

  const search = (e: React.FormEvent) => {
    e.preventDefault();
    const text = q.trim();
    if (mode === 'value') {
      openForm('/sell/', { address: text || undefined });
      return;
    }
    const band = PRICE_BANDS.find((b) => b.label === price)!;
    runListingSearch({ text: text || undefined, cat: mode === 'land' ? 'land' : 'all', minPrice: band.min, maxPrice: band.max });
  };

  return (
    <section className="hero" aria-label="Introduction">
      <svg className="hero__art" viewBox="0 0 1280 820" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <g className="hero__sun--d" transform={`translate(0 ${SUN_DY})`}>
          <circle cx="990" cy="350" r="170" fill="#E9A866" opacity=".12" />
          <circle cx="990" cy="350" r="96" fill="#E3A35C" />
        </g>
        <g className="hero__sun--m">
          <circle cx="800" cy="455" r="100" fill="#E3A35C" />
        </g>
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
        <Link className="hero__sell" href="/sell/#contact">Selling? See what your place is worth <span aria-hidden="true">→</span></Link>
        <div className="hero__aside">
          <Landmarks />
        </div>
      </div>
    </section>
  );
}
