'use client';
import { useState } from 'react';
import Link from 'next/link';
import type { MapGeo } from '../lib/geo';
import { TOWNS, ST_NAME, FIPS, areaKey, type StateKey } from '../lib/data';
import { PhotoSlot } from './Ph';
import { runListingSearch, askMatt } from '../lib/listings/bus';

const MAP_W = 640, MAP_H = 560;
const PX = (v: number) => ((v / MAP_W) * 100).toFixed(2) + '%';
const PY = (v: number) => ((v / MAP_H) * 100).toFixed(2) + '%';
const STATES: StateKey[] = ['NC', 'GA', 'TN'];
/** Labels that crowd their neighbours on phones; their dots stay tappable and the panel names them. */
const MINOR = ['Ducktown', 'McCaysville', 'Young Harris', 'Marble'];

export function TownFinder({ geo }: { geo: MapGeo }) {
  const [hov, setHov] = useState('Murphy');
  const [mapSt, setMapSt] = useState<StateKey>('NC');
  const town = TOWNS.find((t) => t.name === hov)!;
  const activeKey = FIPS[town.st] + '-' + town.county.replace(' Co.', '');

  const pick = (name: string) => {
    const t = TOWNS.find((x) => x.name === name)!;
    setHov(name);
    setMapSt(t.st);
  };
  const pickState = (k: StateKey) => {
    setMapSt(k);
    if (town.st !== k) setHov(TOWNS.find((t) => t.st === k)!.name);
  };

  return (
    <section className="towns" id="towns" aria-labelledby="towns-h">
      <div className="towns__intro">
        <div className="towns__title">
          <span className="eyebrow eyebrow--orange">TOWN FINDER</span>
          <h2 id="towns-h">Western North Carolina and the towns next door.</h2>
        </div>
        <p>Murphy sits where three states meet. Pick a town to see the drive, the elevation and what it&rsquo;s like to live there.</p>
      </div>

      <div className="towns__grid">
        <div className="map">
          <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} role="img" aria-label="Map of the North Carolina, Georgia and Tennessee corner around Murphy">
            <defs>
              <clipPath id="mapclip"><rect width={MAP_W} height={MAP_H} /></clipPath>
              <radialGradient id="mapvig" cx=".5" cy=".5" r=".75">
                <stop offset=".6" stopColor="#1A2316" stopOpacity="0" />
                <stop offset="1" stopColor="#1A2316" stopOpacity=".85" />
              </radialGradient>
            </defs>
            <g clipPath="url(#mapclip)">
              {geo.counties.map((c) => (
                <path key={c.key} d={c.d} fill={c.key === activeKey ? '#46623A' : c.fill} className="map__county" />
              ))}
              {geo.topo.map((d, i) => (
                <path key={i} d={d} fill="none" stroke="#A9B98E" strokeOpacity=".07" strokeWidth="1" />
              ))}
              <path d={geo.cmesh} fill="none" stroke="#8C9A6E" strokeOpacity=".35" strokeWidth=".8" strokeDasharray="2 3" />
              {geo.rings.map((r) => (
                <circle key={r.label} cx={r.cx} cy={r.cy} r={r.r} fill="none" stroke="#F1EBDF" strokeOpacity=".22" strokeWidth="1" strokeDasharray="1 5" strokeLinecap="round" />
              ))}
              <path d={geo.smesh} fill="none" stroke="#1A2316" strokeWidth="5" strokeOpacity=".7" />
              <path d={geo.smesh} fill="none" stroke="#D9894A" strokeWidth="1.6" strokeDasharray="8 4" />
              {geo.lakes.map((k) => (
                <path key={k.name} d={k.wave} fill="none" stroke="#8FB0A0" strokeWidth="1.4" strokeLinecap="round" />
              ))}
              {geo.towns.map((g) => {
                const t = TOWNS.find((x) => x.name === g.name)!;
                const on = t.name === hov;
                return (
                  <g key={g.name} className="map__town" opacity={t.st !== mapSt ? 0.35 : 1} onMouseEnter={() => pick(t.name)} onClick={() => pick(t.name)}>
                    <circle cx={g.x} cy={g.y} r="22" fill="transparent" />
                    <circle cx={g.x} cy={g.y} r="18" fill="#D9894A" fillOpacity={on ? 0.25 : 0} className="map__halo" />
                    <circle cx={g.x} cy={g.y} r="5.5" fill={on ? '#D9894A' : '#F1EBDF'} stroke="#1A2316" strokeWidth="2" className="map__dot" />
                  </g>
                );
              })}
              <g transform="translate(604 40)">
                <circle r="17" fill="#1A2316" fillOpacity=".8" stroke="#5E7040" strokeWidth="1" />
                <path d="M0 -12 L4 2 L0 -1 L-4 2 Z" fill="#D9894A" />
                <path d="M0 12 L4 -2 L0 1 L-4 -2 Z" fill="#5E7040" />
                <text y="-21" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9" fill="#D6C7A8">N</text>
              </g>
              <g transform="translate(612 532)">
                <path d={geo.scale} stroke="#D6C7A8" strokeWidth="1.5" fill="none" />
                <text x="0" y="-8" textAnchor="end" fontFamily="var(--font-mono)" fontSize="9" fill="#D6C7A8">10 MI</text>
              </g>
              <rect width={MAP_W} height={MAP_H} fill="url(#mapvig)" pointerEvents="none" />
            </g>
          </svg>
          <div className="map__labels">
            {geo.states.map((s) => (
              <span key={s.name} className="map__state" style={{ left: PX(s.x), top: PY(s.y), color: s.fill, opacity: s.o, ['--fs' as string]: s.size }}>
                {s.name}
              </span>
            ))}
            {geo.labels.map((l) => (
              <span key={l.name} className="map__countylbl" style={{ left: PX(l.x), top: PY(l.y) }}>{l.name}</span>
            ))}
            {geo.rings.map((r) => (
              <span key={r.label} className="map__ring" style={{ left: PX(r.lx), top: PY(r.ly) }}>{r.label}</span>
            ))}
            {geo.lakes.map((k) => (
              <span key={k.name} className="map__lake" style={{ left: PX(k.lx), top: PY(k.ly - 4), transform: k.anchor === 'end' ? 'translate(-100%,-50%)' : 'translate(0,-50%)' }}>
                {k.name}
              </span>
            ))}
            {geo.towns.map((g) => {
              const t = TOWNS.find((x) => x.name === g.name)!;
              const on = t.name === hov;
              const lx = t.side === 'l' ? g.x - 11 : g.x + 11;
              return (
                <button
                  key={g.name}
                  type="button"
                  className={`map__townlbl ${MINOR.includes(t.name) ? 'map__townlbl--minor' : ''}`}
                  aria-pressed={on}
                  onMouseEnter={() => pick(t.name)}
                  onFocus={() => pick(t.name)}
                  onClick={() => pick(t.name)}
                  style={{
                    left: PX(lx), top: PY(g.y),
                    transform: t.side === 'l' ? 'translate(-100%,-50%)' : 'translate(0,-50%)',
                    color: on ? '#E3A35C' : '#E6DCC6',
                    opacity: t.st !== mapSt ? 0.35 : 1,
                  }}
                >
                  {t.name}
                </button>
              );
            })}
          </div>
          <div className="map__legend" aria-hidden="true">
            <span><i className="lg-dot" />TOWN</span>
            <span><i className="lg-line" />STATE LINE</span>
            <span><i className="lg-ring" />MILES FROM MURPHY</span>
          </div>
        </div>

        <article className="townpanel" aria-live="polite">
          <div className="townpanel__photo">
            {TOWNS.map((t) => (
              <div key={t.slug} className="townpanel__img" style={{ opacity: t.name === hov ? 1 : 0 }} aria-hidden={t.name !== hov}>
                <PhotoSlot label={`${t.name}, ${t.st}`} tone="dark" />
              </div>
            ))}
            <span className="townpanel__badge">{ST_NAME[town.st].toUpperCase()}</span>
            <span className="townpanel__coord">{town.coord}</span>
          </div>
          <div className="townpanel__body">
            <div className="townpanel__name">
              <h3>{town.name}</h3>
              <span>{town.county.toUpperCase()}</span>
            </div>
            <p className="townpanel__note">{town.note}</p>
            <dl className="stats">
              <div><dt>ELEVATION</dt><dd>{town.elev} ft</dd></div>
              <div><dt>TO ATLANTA</dt><dd>{town.atl}</dd></div>
              <div><dt>TO MURPHY</dt><dd>{town.fm === '—' ? 'Home base' : town.fm}</dd></div>
            </dl>
            <span className="townpanel__tn" style={{ opacity: town.st !== 'NC' ? 1 : 0 }} aria-hidden={town.st === 'NC'}>
              {town.st === 'NC' ? '\u00a0' : `${ST_NAME[town.st]} buyers: I\u2019ll connect you with a ${ST_NAME[town.st]} agent I trust.`}
            </span>
            <div className="townpanel__ctas">
              {town.st === 'NC' ? (
                <a className="btn btn--orange" href="#listings" onClick={(e) => { e.preventDefault(); runListingSearch({ town: town.name }); }}>Homes for sale in {town.name}</a>
              ) : (
                <a className="btn btn--orange" href="#contact" onClick={(e) => { e.preventDefault(); askMatt(`I'm interested in ${town.name}, ${town.st}. Please connect me with a ${ST_NAME[town.st]} agent you trust.`); }}>Get a {ST_NAME[town.st]} agent referral</a>
              )}
              <Link className="btn btn--ghost" href={`/things-to-do/?area=${areaKey(town.county, town.st)}`}>Things to do in {town.name} →</Link>
            </div>
          </div>
        </article>
      </div>

      <div className="statetabs">
        <div className="statetabs__row" role="tablist" aria-label="State">
          {STATES.map((k) => (
            <button key={k} role="tab" aria-selected={k === mapSt} className={k === mapSt ? 'is-on' : ''} onClick={() => pickState(k)}>
              {ST_NAME[k]}
              <span>{TOWNS.filter((t) => t.st === k).length}</span>
            </button>
          ))}
        </div>
        <div className="statetabs__group">
          <span className="statetabs__label">{ST_NAME[mapSt].toUpperCase()}</span>
          <div className="statetabs__chips">
            {TOWNS.filter((t) => t.st === mapSt).map((t) => (
              <button key={t.slug} className={`townchip ${t.name === hov ? 'is-on' : ''}`} onClick={() => setHov(t.name)} onMouseEnter={() => setHov(t.name)}>
                {t.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
