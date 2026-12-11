'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { TOWNS } from '../lib/data';
import { GUIDES } from '../lib/townGuides';

const WANTS = [
  ['lake', 'Near a lake'],
  ['land', 'Land and acreage'],
  ['town', 'Walk to town'],
  ['atl', 'Closer to Atlanta'],
  ['quiet', 'Quiet and remote'],
  ['nc', 'North Carolina only'],
] as const;
type Want = (typeof WANTS)[number][0];

const mins = (s: string) => { const h = /(\d+) hr/.exec(s); const m = /hr (\d+)|^(\d+) min/.exec(s); return (h ? +h[1] * 60 : 0) + (m ? +(m[1] ?? m[2]) : 0); };

/** "Which town fits?" — a quick, honest shortlist from the town guide tags. */
export function TownMatch() {
  const [want, setWant] = useState<Set<Want>>(new Set(['lake']));
  const toggle = (w: Want) => setWant((s) => { const n = new Set(s); n.has(w) ? n.delete(w) : n.add(w); return n; });
  const picks = useMemo(() => {
    return TOWNS.filter((t) => !want.has('nc') || t.st === 'NC')
      .map((t) => {
        const tags = (GUIDES[t.slug]?.goodFor ?? []).join(' ').toLowerCase() + ' ' + t.note.toLowerCase();
        let s = 0;
        if (want.has('lake') && /lake/.test(tags)) s += 2;
        if (want.has('land') && /land|acreage|farm/.test(tags)) s += 2;
        if (want.has('town') && /walk|in-town|small-town|downtown|square/.test(tags)) s += 2;
        if (want.has('quiet') && /quiet|remote/.test(tags)) s += 2;
        if (want.has('atl')) s += Math.max(0, 3 - (mins(t.atl) - 85) / 25);
        if (t.st === 'NC') s += 0.5;
        return { t, s };
      })
      .sort((a, b) => b.s - a.s)
      .slice(0, 3);
  }, [want]);
  return (
    <div className="tmatch">
      <h3>Which town fits?</h3>
      <p className="tmatch__text">Pick what matters most.</p>
      <div className="tmatch__opts" role="group" aria-label="What matters">
        {WANTS.map(([k, label]) => (
          <button key={k} type="button" aria-pressed={want.has(k)} className={want.has(k) ? 'is-on' : ''} onClick={() => toggle(k)}>{label}</button>
        ))}
      </div>
      <ol className="tmatch__list">
        {picks.map(({ t }) => (
          <li key={t.slug}>
            <Link href={`/towns/${t.slug}/`}>
              <span><b>{t.name}, {t.st}</b><small>{t.county} · {t.atl} to Atlanta</small></span>
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
