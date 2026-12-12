'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { MapGeo } from '../lib/geo';
import { FIPS, ST_NAME, type StateKey } from '../lib/data';
import { PLACES, CATS, CAT, GROUPS, LEGEND, AREAS, placeArea, placeColor, type CatKey, type Place } from '../lib/places';
import { asset } from '../lib/asset';

const MAP_W = 640, MAP_H = 560;
const PX = (v: number) => ((v / MAP_W) * 100).toFixed(2) + '%';
const PY = (v: number) => ((v / MAP_H) * 100).toFixed(2) + '%';
const STATES: StateKey[] = ['NC', 'GA', 'TN'];
const EVT = 'ttd:filter';
const PAGE = 12;
/** Town labels that crowd their neighbours on small maps. */
const MINOR = ['Ducktown', 'McCaysville', 'Young Harris', 'Marble', 'Brasstown', 'Andrews'];

/** Header tiles: each one sets a group of categories in the explorer below and scrolls to it. */
export function ThingsGroups() {
  const count = (cats: CatKey[]) => PLACES.filter((p) => p.cats.some((c) => cats.includes(c))).length;
  return (
    <div className="tgroups" role="group" aria-label="Pick a starting point">
      <span className="tgroups__h">PICK A STARTING POINT</span>
      <div className="tgroups__grid">
        {GROUPS.map((g) => (
          <button
            key={g.label}
            type="button"
            className="tgroup"
            onClick={() => {
              window.dispatchEvent(new CustomEvent(EVT, { detail: { cats: g.cats } }));
              document.getElementById('explore')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
          >
            <i style={{ background: CAT[g.cats[0]].color }} aria-hidden="true" />
            <strong>{g.label}</strong>
            <span>{g.text}</span>
            <em>{count(g.cats)} places</em>
          </button>
        ))}
      </div>
    </div>
  );
}

export function ThingsExplorer({ geo, pts }: { geo: MapGeo; pts: { id: string; x: number; y: number }[] }) {
  const [q, setQ] = useState('');
  const [st, setSt] = useState<StateKey | 'all'>('all');
  const [area, setArea] = useState('');
  const [cats, setCats] = useState<CatKey[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const [flash, setFlash] = useState<string | null>(null);
  const [limit, setLimit] = useState(PAGE);
  const listRef = useRef<HTMLDivElement>(null);
  const xy = useMemo(() => Object.fromEntries(pts.map((p) => [p.id, p])), [pts]);

  // Links from other pages: ?area=cherokee-nc, ?cat=lakes, ?state=GA
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const a = sp.get('area');
    if (a && AREAS.some((x) => x.key === a)) { setArea(a); setSt(AREAS.find((x) => x.key === a)!.state); }
    const c = sp.get('cat')?.split(',').filter((k): k is CatKey => k in CAT);
    if (c?.length) setCats(c);
    const s = sp.get('state')?.toUpperCase();
    if (s && (STATES as string[]).includes(s)) setSt(s as StateKey);
    const on = (e: Event) => { setCats((e as CustomEvent<{ cats: CatKey[] }>).detail.cats); setArea(''); setSt('all'); setQ(''); setLimit(PAGE); };
    // "On the map" links (#p-<id>) from the picks and seasons: show everything, then jump to the card.
    const onHash = () => {
      const id = window.location.hash.startsWith('#p-') ? window.location.hash.slice(3) : '';
      if (!PLACES.some((p) => p.id === id)) return;
      setCats([]); setArea(''); setSt('all'); setQ(''); setLimit(PLACES.length);
      window.setTimeout(() => {
        document.getElementById(`p-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setActive(id); setFlash(id);
        window.setTimeout(() => setFlash((f) => (f === id ? null : f)), 1600);
      }, 60);
    };
    onHash();
    window.addEventListener(EVT, on);
    window.addEventListener('hashchange', onHash);
    return () => { window.removeEventListener(EVT, on); window.removeEventListener('hashchange', onHash); };
  }, []);

  const needle = q.trim().toLowerCase();
  const base = (p: Place) =>
    (st === 'all' || p.state === st) &&
    (!area || placeArea(p) === area) &&
    (!needle || `${p.name} ${p.town} ${p.county} ${p.blurb} ${p.cats.map((c) => CAT[c].label).join(' ')}`.toLowerCase().includes(needle));
  const matchCat = (p: Place) => !cats.length || p.cats.some((c) => cats.includes(c));
  const shown = PLACES.filter((p) => base(p) && matchCat(p));
  const shownIds = new Set(shown.map((p) => p.id));
  const catCount = (k: CatKey) => PLACES.filter((p) => base(p) && p.cats.includes(k)).length;
  const areaCounty = area ? (() => { const a = AREAS.find((x) => x.key === area)!; return FIPS[a.state] + '-' + a.label.split(' Co.')[0]; })() : '';
  const filtered = !!(q || st !== 'all' || area || cats.length);
  const reset = () => { setQ(''); setSt('all'); setArea(''); setCats([]); };
  const toggle = (k: CatKey) => setCats((c) => (c.includes(k) ? c.filter((x) => x !== k) : [...c, k]));
  const activePlace = active ? PLACES.find((p) => p.id === active) : undefined;

  useEffect(() => setLimit((l) => (l === PLACES.length ? l : PAGE)), [q, st, area, cats]);

  const goTo = (id: string) => {
    const idx = shown.findIndex((p) => p.id === id);
    if (idx >= limit) setLimit(idx + 1);
    setActive(id);
    setFlash(id);
    window.setTimeout(() => document.getElementById(`p-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 30);
    window.setTimeout(() => setFlash((f) => (f === id ? null : f)), 1600);
  };

  return (
    <section className="ttd" id="explore" aria-labelledby="explore-h">
      <div className="ttd__head">
        <div className="sect__head">
          <span className="eyebrow eyebrow--brown">EXPLORE THE CORNER</span>
          <h2 id="explore-h">Everything worth the drive, on one map.</h2>
        </div>
        <div className="ttd__bar">
          <label className="ttd__search">
            <span className="sr-only">Search places</span>
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search: waterfall, trout, apples…" />
          </label>
          <div className="seg" role="group" aria-label="State">
            {(['all', ...STATES] as const).map((k) => (
              <button key={k} type="button" aria-pressed={st === k} onClick={() => { setSt(k); if (k !== 'all' && area && !area.endsWith('-' + k.toLowerCase())) setArea(''); }}>
                {k === 'all' ? 'All' : k}
              </button>
            ))}
          </div>
          <label className="ttd__area">
            <span className="sr-only">County</span>
            <select value={area} onChange={(e) => { setArea(e.target.value); const a = AREAS.find((x) => x.key === e.target.value); if (a) setSt(a.state); }}>
              <option value="">Every county</option>
              {AREAS.filter((a) => st === 'all' || a.state === st).map((a) => (
                <option key={a.key} value={a.key}>{a.label}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="ttd__chips" role="group" aria-label="Categories">
        <button type="button" className="chip" aria-pressed={!cats.length} onClick={() => setCats([])}>Everything</button>
        {CATS.map((c) => {
          const n = catCount(c.key);
          return (
            <button key={c.key} type="button" className="chip" aria-pressed={cats.includes(c.key)} disabled={!n && !cats.includes(c.key)} onClick={() => toggle(c.key)}>
              <i style={{ background: c.color }} aria-hidden="true" />{c.label}<em>{n}</em>
            </button>
          );
        })}
      </div>

      <div className="ttd__grid">
        <div className="ttd__mapwrap">
          <div className="map ttd__map">
            <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} role="img" aria-label="Map of things to do around the North Carolina, Georgia and Tennessee corner">
              <defs>
                <clipPath id="tmapclip"><rect width={MAP_W} height={MAP_H} /></clipPath>
                <radialGradient id="tmapvig" cx=".5" cy=".5" r=".75">
                  <stop offset=".6" stopColor="#1A2316" stopOpacity="0" />
                  <stop offset="1" stopColor="#1A2316" stopOpacity=".85" />
                </radialGradient>
              </defs>
              <g clipPath="url(#tmapclip)">
                {geo.counties.map((c) => {
                  const dim = st !== 'all' && !c.key.startsWith(FIPS[st] + '-');
                  return <path key={c.key} d={c.d} fill={c.key === areaCounty ? '#46623A' : c.fill} opacity={dim ? 0.55 : 1} className="map__county" />;
                })}
                {geo.topo.map((d, i) => <path key={i} d={d} fill="none" stroke="#A9B98E" strokeOpacity=".07" strokeWidth="1" />)}
                <path d={geo.cmesh} fill="none" stroke="#8C9A6E" strokeOpacity=".35" strokeWidth=".8" strokeDasharray="2 3" />
                <path d={geo.smesh} fill="none" stroke="#1A2316" strokeWidth="5" strokeOpacity=".7" />
                <path d={geo.smesh} fill="none" stroke="#D9894A" strokeWidth="1.6" strokeDasharray="8 4" />
                {geo.lakes.map((k) => <path key={k.name} d={k.wave} fill="none" stroke="#8FB0A0" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />)}
                {geo.towns.map((t) => <circle key={t.name} cx={t.x} cy={t.y} r="2" fill="#F1EBDF" opacity=".5" />)}
                {PLACES.filter((p) => xy[p.id]).sort((a, b) => Number(shownIds.has(a.id)) - Number(shownIds.has(b.id)) || Number(a.id === active) - Number(b.id === active)).map((p) => {
                  const { x, y } = xy[p.id];
                  const on = shownIds.has(p.id);
                  const hot = p.id === active;
                  return (
                    <g
                      key={p.id}
                      className={`tdot ${on ? '' : 'tdot--off'}`}
                      role={on ? 'button' : undefined}
                      tabIndex={on ? 0 : -1}
                      aria-label={on ? `${p.name}, ${p.town || p.state}` : undefined}
                      onFocus={() => on && setActive(p.id)}
                      onKeyDown={(e) => { if (on && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); goTo(p.id); } }}
                      onMouseEnter={() => on && setActive(p.id)}
                      onMouseLeave={() => setActive((a) => (a === p.id ? null : a))}
                      onClick={() => on && goTo(p.id)}
                    >
                      <circle cx={x} cy={y} r="20" fill="transparent" />
                      {hot && <circle cx={x} cy={y} r="15" fill={placeColor(p)} fillOpacity=".28" />}
                      <circle cx={x} cy={y} r={hot ? 7 : p.featured ? 6 : 5} fill={placeColor(p)} stroke="#1A2316" strokeWidth="2" />
                      {p.featured && <circle cx={x} cy={y} r="1.8" fill="#1A2316" />}
                    </g>
                  );
                })}
                <rect width={MAP_W} height={MAP_H} fill="url(#tmapvig)" pointerEvents="none" />
              </g>
            </svg>
            <div className="map__labels">
              {geo.states.map((s) => (
                <span key={s.name} className="map__state" style={{ left: PX(s.x), top: PY(s.y), color: s.fill, opacity: s.o * 0.8, ['--fs' as string]: s.size }}>{s.name}</span>
              ))}
              {geo.towns.map((t) => (
                <span key={t.name} className={`ttd__town ${MINOR.includes(t.name) ? 'ttd__town--minor' : ''}`} style={{ left: PX(t.x + 5), top: PY(t.y) }}>{t.name}</span>
              ))}
              {activePlace && xy[activePlace.id] && (
                <span className="ttd__tip" style={{ left: PX(xy[activePlace.id].x), top: PY(xy[activePlace.id].y - 16) }}>
                  {activePlace.name}<small>{activePlace.town}, {activePlace.state}</small>
                </span>
              )}
            </div>
            <div className="map__legend ttd__legend" aria-hidden="true">
              {LEGEND.map((l) => <span key={l.label}><i className="lg-dot" style={{ background: l.color }} />{l.label}</span>)}
            </div>
          </div>
          <p className="ttd__hint">Tap a dot to jump to it. Bigger dots with a center are Matt&rsquo;s picks.</p>
        </div>

        <div className="ttd__list" ref={listRef}>
          <div className="ttd__count" aria-live="polite">
            <span><strong>{shown.length}</strong> {shown.length === 1 ? 'place' : 'places'}{st !== 'all' ? ` in ${ST_NAME[st]}` : ''}{area ? `, ${AREAS.find((a) => a.key === area)?.label.split(',')[0]}` : ''}</span>
            {filtered && <button type="button" onClick={reset}>Clear filters</button>}
          </div>
          {shown.length ? (
            <div className="tcards">
              {shown.slice(0, limit).map((p) => (
                <article
                  key={p.id}
                  id={`p-${p.id}`}
                  className={`tcard ${p.id === active ? 'is-on' : ''} ${p.id === flash ? 'is-flash' : ''}`}
                  onMouseEnter={() => setActive(p.id)}
                  onMouseLeave={() => setActive((a) => (a === p.id ? null : a))}
                >
                  {p.photo && <div className="tcard__img"><img src={asset(p.photo)} alt={`${p.name}, ${p.town}, ${p.state}`} loading="lazy" /></div>}
                  <div className="tcard__top">
                    <span className="tcard__cats"><i style={{ background: placeColor(p) }} aria-hidden="true" />{p.cats.slice(0, 2).map((c) => CAT[c].label).join(' · ').toUpperCase()}</span>
                    {p.featured && <span className="tcard__pick">MATT&rsquo;S PICK</span>}
                  </div>
                  <h3>{p.name}</h3>
                  <p className="tcard__where">{p.town ? `${p.town}, ${p.state}` : ST_NAME[p.state]} · {p.county} Co.</p>
                  <p className="tcard__blurb">{p.blurb}</p>
                  {p.when && <p className="tcard__when"><span>WHEN</span>{p.when}</p>}
                  <div className="tcard__links">
                    {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer">Official site<span className="sr-only"> for {p.name}</span> ↗</a>}
                    <a href={`https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lon}`} target="_blank" rel="noopener noreferrer">Directions<span className="sr-only"> to {p.name}</span> ↗</a>
                  </div>
                </article>
              ))}
            </div>
          ) : null}
          {shown.length > limit && (
            <button type="button" className="btn btn--line ttd__more" onClick={() => setLimit(shown.length)}>
              Show all {shown.length} places
            </button>
          )}
          {shown.length ? null : (
            <div className="ttd__empty">
              <p>Nothing matches those filters yet.</p>
              <button type="button" className="btn btn--line" onClick={reset}>Show everything</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
