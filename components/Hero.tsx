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
/** Faint sun rays (18 slim wedges) that turn very slowly behind the glow. */
const RAYS_D = 'M1114.9 344.4L1240.0 350.0L1114.9 355.6ZM1109.3 387.4L1224.9 435.5L1105.4 398.0ZM1089.3 426.0L1181.5 510.7L1082.0 434.6ZM1057.3 455.3L1115.0 566.5L1047.6 461.0ZM1017.2 472.0L1033.4 596.2L1006.1 474.0ZM973.9 474.0L946.6 596.2L962.8 472.0ZM932.4 461.0L865.0 566.5L922.7 455.3ZM898.0 434.6L798.5 510.7L890.7 426.0ZM874.6 398.0L755.1 435.5L870.7 387.4ZM865.1 355.6L740.0 350.0L865.1 344.4ZM870.7 312.6L755.1 264.5L874.6 302.0ZM890.7 274.0L798.5 189.3L898.0 265.4ZM922.7 244.7L865.0 133.5L932.4 239.0ZM962.8 228.0L946.6 103.8L973.9 226.0ZM1006.1 226.0L1033.4 103.8L1017.2 228.0ZM1047.6 239.0L1115.0 133.5L1057.3 244.7ZM1082.0 265.4L1181.5 189.3L1089.3 274.0ZM1105.4 302.0L1224.9 264.5L1109.3 312.6Z';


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
          <g className="sun-rays" style={{ transformOrigin: '990px 350px' }} opacity=".08">
            <path d={RAYS_D} fill="#E3A35C" />
          </g>
          <circle className="sun-glow" cx="990" cy="350" r="170" fill="#E9A866" opacity=".12" />
          <circle className="sun-ring" cx="990" cy="350" r="100" fill="none" stroke="#F2B66A" strokeWidth="3" opacity="0" />
          <circle className="sun-ring sun-ring--2" cx="990" cy="350" r="100" fill="none" stroke="#F2B66A" strokeWidth="3" opacity="0" />
          <circle className="sun-core" cx="990" cy="350" r="96" fill="#E3A35C" />
        </g>
        <g className="hero__sun--m">
          <circle className="sun-glow" cx="800" cy="455" r="150" fill="#E9A866" opacity=".12" />
          <circle className="sun-ring" cx="800" cy="455" r="104" fill="none" stroke="#F2B66A" strokeWidth="4" opacity="0" />
          <circle className="sun-core" cx="800" cy="455" r="100" fill="#E3A35C" />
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
