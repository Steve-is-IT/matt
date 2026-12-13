'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

/** Rotating landmark showcase in the home hero: one place at a time from the tri-state corner. */
const LANDMARKS: { name: string; where: string; fact: string; st: string; href: string }[] = [
  { name: 'Hiwassee Lake', where: 'Murphy, NC', fact: 'A deep TVA lake ten minutes from town', st: 'NC', href: '/things-to-do/#p-hiwassee-lake' },
  { name: 'Brasstown Bald', where: 'Towns Co., GA', fact: 'Highest point in Georgia, 4,784 ft', st: 'GA', href: '/things-to-do/#p-brasstown-bald' },
  { name: 'Cherohala Skyway', where: 'Robbinsville, NC to Tellico Plains, TN', fact: '43 miles of overlooks, climbing past 5,000 ft', st: 'NC · TN', href: '/things-to-do/#p-cherohala-skyway' },
  { name: 'Fontana Dam', where: 'Graham Co., NC', fact: 'Tallest concrete dam east of the Rockies, 480 ft', st: 'NC', href: '/things-to-do/#p-fontana-dam' },
  { name: 'Ocoee River', where: 'Polk Co., TN', fact: 'Whitewater from the 1996 Olympic Games', st: 'TN', href: '/things-to-do/#p-ocoee-rafting' },
  { name: 'Lake Chatuge', where: 'Hayesville, NC & Hiawassee, GA', fact: 'One lake, two states, mountain views all around', st: 'NC · GA', href: '/things-to-do/#p-lake-chatuge' },
  { name: 'Joyce Kilmer Forest', where: 'Robbinsville, NC', fact: 'Old-growth tulip poplars hundreds of years old', st: 'NC', href: '/things-to-do/#p-joyce-kilmer' },
  { name: 'Blue Ridge Scenic Railway', where: 'Blue Ridge, GA', fact: 'Vintage train along the Toccoa River', st: 'GA', href: '/things-to-do/#p-blue-ridge-railway' },
  { name: 'Bald River Falls', where: 'Tellico Plains, TN', fact: 'A 90-foot waterfall right beside the road', st: 'TN', href: '/things-to-do/#p-bald-river-falls' },
];
const EVERY = 4500;

export function Landmarks() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % LANDMARKS.length), EVERY);
    return () => window.clearInterval(t);
  }, [paused]);
  const l = LANDMARKS[i];
  return (
    <div className="lmark" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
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
    </div>
  );
}
