'use client';
import { useEffect, useRef, useState } from 'react';
import type { Listing } from '../lib/listings';
import { factsLine, fmtPrice } from '../lib/listings/search';
import { SITE, PH } from '../lib/site';
import { Ph, PhotoSlot } from './Ph';
import { asset } from '../lib/asset';
import { COMPARE } from '../lib/compare';
import { Price, Badge } from './Price';

const FEATURE_LABEL: Record<string, string> = {
  lakefront: 'Lakefront', 'lake-access': 'Lake access', views: 'Mountain views', creek: 'Creek', river: 'River frontage',
  barn: 'Barn', fiber: 'Fiber internet', 'paved-road': 'Paved road', 'str-ok': 'Ask about short-term rental', dock: 'Dock',
};

/** The number tiles: size facts from the listing, then price per foot (or acre) and yearly county tax worked out from them. */
function factTiles(l: Listing, tax: number | null) {
  const usd = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;
  const t: [string, string | number][] = [];
  if (l.beds != null) t.push(['BEDS', l.beds]);
  if (l.baths != null) t.push(['BATHS', l.baths]);
  if (l.sqft) t.push(['SQ FT', l.sqft.toLocaleString('en-US')]);
  if (l.acres) t.push(['ACRES', l.acres]);
  if (l.price && l.sqft) t.push(['PER SQ FT', usd(l.price / l.sqft)]);
  else if (l.price && l.acres && l.cat === 'land') t.push(['PER ACRE', usd(l.price / l.acres)]);
  if (tax) t.push(['EST. TAX', usd(tax)]);
  return t;
}

export function ListingDetail({ listing: l, onClose, onAsk }: { listing: Listing; onClose: () => void; onAsk: (message: string, topic?: string) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [n, setN] = useState(0);
  const count = l.photos.length;
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const what = `"${l.title}" in ${l.town} (${fmtPrice(l.price)})`;
  const county = l.county.replace(/ (Co\.|County)$/i, '');
  const rate = COMPARE.states.find((s) => s.k === l.state)?.counties.find((c) => c.name === county)?.rate;
  const tax = rate && l.price ? Math.round((l.price * rate) / 10) * 10 : null;
  const facts = factTiles(l, tax);
  const ask = () => onAsk(`I'd like to know more about ${what}.`, 'Just a question');
  const visit = () => onAsk(`I'd like to see ${what}. Good days for me are: `, 'Schedule a showing');
  const tel = SITE.agentPhone?.replace(/[^\d+]/g, '');

  return (
    <dialog
      ref={ref}
      className="ldetail"
      aria-labelledby="ld-title"
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
    >
      <div className="ldetail__inner">
        <button type="button" className="ldetail__x" onClick={onClose} aria-label="Close">×</button>
        <div className="ldetail__img">
          {count ? <img src={asset(l.photos[n % count])} alt={`${l.title}, photo ${(n % count) + 1} of ${count}`} /> : <PhotoSlot label={l.photoHint} />}
          {count > 1 && (
            <div className="ldetail__nav">
              <button type="button" aria-label="Previous photo" onClick={() => setN((x) => (x - 1 + count) % count)}>‹</button>
              <span>{(n % count) + 1} / {count}</span>
              <button type="button" aria-label="Next photo" onClick={() => setN((x) => (x + 1) % count)}>›</button>
            </div>
          )}
          <span className="listing__tag">{l.tag}</span>
          {l.sample && <span className="listing__sample">SAMPLE</span>}
          <Badge l={l} />
        </div>
        <div className="ldetail__body">
          <div className="ldetail__top">
            <div>
              <Price l={l} className="listing__price" />
              <h3 id="ld-title">{l.title}</h3>
              <span className="listing__loc">{l.address ? `${l.address}, ` : ''}{l.town}, {l.state} {l.zip} · {l.county}{l.lake ? ` · ${l.lake}` : ''}</span>
            </div>
          </div>
          <dl className="ldetail__facts">
            {facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          {tax && <span className="ldetail__note">Tax is per year, estimated from the {county} County rate before any city or fire district tax.</span>}
          <p className="ldetail__desc">{l.description}</p>
          <ul className="ldetail__features">
            {l.features.map((f) => <li key={f}>{FEATURE_LABEL[f] ?? f}</li>)}
          </ul>
          <span className="listing__meta">{l.meta.join(' · ')}</span>
          <div className="ldetail__ctas">
            {tel && <a className="btn btn--orange ldetail__text" href={`sms:${tel}?&body=${encodeURIComponent(`Hi Matt, I'd like to know more about ${what}.`)}`}>Text Matt about this one</a>}
            <button type="button" className={`btn btn--orange ${tel ? 'ldetail__ask' : ''}`} onClick={ask}>Ask Matt about this property</button>
            <button type="button" className="btn btn--line" onClick={visit}>Schedule a showing</button>
          </div>
          <span className="listing__courtesy">
            LISTING COURTESY OF <Ph value={l.listingFirm ?? SITE.listingFirm} label={PH.listingFirm} />
            {l.mlsId ? ` · MLS #${l.mlsId}` : ''} · {factsLine(l).toUpperCase()}
          </span>
          {l.sample && <span className="sample-note">Sample listing for layout and testing. Not a real property.</span>}
        </div>
      </div>
    </dialog>
  );
}
