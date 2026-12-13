'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import data from '../content/landmarks.json';
import { asset } from '../lib/asset';

type Photo = { src: string; season?: string; credit?: string };
type Landmark = { name: string; where: string; fact: string; st: string; href: string; photos?: Photo[] };

/** Rotating landmark showcase in the home hero. Places and photos are edited in the admin ("Landmarks"). */
const LANDMARKS = (data.items as Landmark[]).filter((l) => l.name);
const EVERY = 4500;

const seasonNow = () => ['winter', 'winter', 'spring', 'spring', 'spring', 'summer', 'summer', 'summer', 'fall', 'fall', 'fall', 'winter'][new Date().getMonth()];
/** This season's photo if there is one, otherwise an any-season photo, otherwise the first. */
const pickPhoto = (l: Landmark, season: string | null) => {
  const ps = (l.photos ?? []).filter((p) => p.src);
  return (season && ps.find((p) => p.season === season)) || ps.find((p) => !p.season || p.season === 'any') || ps[0] || null;
};

export function Landmarks() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [season, setSeason] = useState<string | null>(null);
  useEffect(() => setSeason(seasonNow()), []);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % LANDMARKS.length), EVERY);
    return () => window.clearInterval(t);
  }, [paused]);
  const photos = useMemo(() => LANDMARKS.map((l) => pickPhoto(l, season)), [season]);
  // Warm the next photo so the crossfade never shows a blank.
  useEffect(() => {
    const next = photos[(i + 1) % LANDMARKS.length];
    if (next) { const im = new Image(); im.src = asset(next.src); }
  }, [i, photos]);
  const l = LANDMARKS[i];
  const p = photos[i];
  return (
    <div className={`lmark ${p ? 'lmark--photo' : ''}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {p && (
        <div className="lmark__photo" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={p.src} src={asset(p.src)} alt="" decoding="async" />
        </div>
      )}
      <div className="lmark__top">
        <span>AROUND THE CORNER</span>
        <span className="lmark__st">{l.st}</span>
      </div>
      <Link key={l.name} href={l.href} className="lmark__body" aria-live="polite">
        <strong>{l.name}</strong>
        <span className="lmark__where">{l.where}</span>
        <span className="lmark__fact">{l.fact}</span>
      </Link>
      <div className="lmark__bar" role="tablist" aria-label="Landmarks">
        {LANDMARKS.map((x, n) => (
          <button
            key={x.name}
            type="button"
            role="tab"
            aria-selected={n === i}
            aria-label={x.name}
            className={n === i ? 'is-on' : ''}
            style={n === i && !paused ? { ['--dur' as string]: `${EVERY}ms` } : undefined}
            onClick={() => setI(n)}
          >
            <i />
          </button>
        ))}
      </div>
      {p?.credit && <span className="lmark__credit">Photo: {p.credit}</span>}
    </div>
  );
}
