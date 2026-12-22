'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { listings as provider, type Listing, type ListingQuery, type ListingCat, type SortKey } from '../lib/listings';
import { FEATURED_IDS } from '../lib/listings/content';
import { asset } from '../lib/asset';
import { PRICE_BANDS, factsLine, outOfState, parseText } from '../lib/listings/search';
import { onListingSearch, askMatt } from '../lib/listings/bus';
import { SITE, PH } from '../lib/site';
import { idxSearchHref } from '../lib/idx';
import { Ph, PhotoSlot } from './Ph';
import { ListingDetail } from './ListingDetail';
import { Price, Badge } from './Price';

type Cat = 'all' | ListingCat;
const TABS: [Cat, string][] = [['all', 'All'], ['lake', 'Lakefront'], ['land', 'Land'], ['cabin', 'Cabins'], ['home', 'Homes']];
const SORTS: [SortKey, string][] = [['featured', 'Featured'], ['price-asc', 'Price: low to high'], ['price-desc', 'Price: high to low'], ['acres-desc', 'Most acreage']];
const PAGE = 6;
const FIT_TOPIC = 'Send me new listings that fit';

const isEmpty = (q: ListingQuery) =>
  !q.text && (!q.cat || q.cat === 'all') && q.minPrice == null && q.maxPrice == null && !q.minAcres && !q.minBeds && !q.feature && !q.town;

function describe(q: ListingQuery) {
  const bits: string[] = [];
  if (q.text) bits.push(`“${q.text}”`);
  if (q.town) bits.push(q.town);
  if (q.feature === 'views') bits.push('mountain views');
  if (q.feature === 'lakefront') bits.push('lakefront');
  if (q.minAcres) bits.push(`${q.minAcres}+ acres`);
  if (q.minBeds) bits.push(`${q.minBeds}+ beds`);
  const band = PRICE_BANDS.find((b) => b.min === q.minPrice && b.max === q.maxPrice && (b.min != null || b.max != null));
  if (band) bits.push(band.label);
  return bits.join(' · ');
}

type Props = {
  /** Starting query, e.g. { town: 'Andrews' } on a town page. */
  initial?: ListingQuery;
  /** Show every match instead of the three featured cards when nothing is filtered. */
  browse?: boolean;
  eyebrow?: string;
  heading?: string;
  /** 'h1' when the listings open the page (Buy, area pages). */
  titleAs?: 'h1' | 'h2';
};

export function Listings({ initial, browse, eyebrow, heading = 'Homes and land for sale', titleAs = 'h2' }: Props = {}) {
  const Title = titleAs;
  const base: ListingQuery = useMemo(() => ({ cat: 'all', sort: 'featured', ...initial }), [initial]);
  const [q, setQ] = useState<ListingQuery>(base);
  const [text, setText] = useState('');
  const [results, setResults] = useState<Listing[] | null>(null);
  const [all, setAll] = useState<Listing[]>([]);
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState<Listing | null>(null);
  const [err, setErr] = useState(false);
  const seq = useRef(0);
  const pushed = useRef(false); // true while the open listing has its own history step

  const searching = !!browse || !isEmpty(q);

  // Run the query against the provider (sample data now, Lofty later).
  useEffect(() => {
    const n = ++seq.current;
    setErr(false);
    provider
      .search(q)
      .then((r) => { if (n === seq.current) { setResults(r); setShown(PAGE); } })
      .catch(() => { if (n === seq.current) { setErr(true); setResults([]); } });
  }, [q]);
  useEffect(() => { provider.search({}).then(setAll).catch(() => {}); }, []);

  // External triggers: hero search, chips, Town Finder, "What's here" cards.
  useEffect(() => onListingSearch((next) => { setText(next.text ?? ''); setQ({ cat: 'all', sort: 'featured', ...next }); }), []);

  // #listings-<cat> (callouts) and #listing-<id> (shareable detail links).
  const openFromHash = useCallback(async () => {
    const h = window.location.hash;
    const cat = /^#listings-(all|lake|land|cabin|home)$/.exec(h);
    if (cat) { setQ({ cat: cat[1] as Cat, sort: 'featured' }); setText(''); document.getElementById('listings')?.scrollIntoView(); }
    const one = /^#listing-([\w-]+)$/.exec(h);
    if (one) { const l = await provider.get(one[1]); if (l) setOpen(l); }
  }, []);
  useEffect(() => {
    openFromHash();
    // Closing a listing with Back also changes the hash; keep the search as it was.
    const onHash = (e: HashChangeEvent) => { if (!/#listing-/.test(e.oldURL) || /#listing-/.test(e.newURL)) openFromHash(); };
    window.addEventListener('hashchange', onHash);
    // Back closes an open listing and keeps the search.
    const onPop = () => { if (!window.location.hash.startsWith('#listing-')) { pushed.current = false; setOpen(null); } };
    window.addEventListener('popstate', onPop);
    return () => { window.removeEventListener('hashchange', onHash); window.removeEventListener('popstate', onPop); };
  }, [openFromHash]);

  const list = useMemo(() => {
    if (!results) return [];
    if (searching) return results;
    // Default view = the design's three featured cards.
    const featured = FEATURED_IDS.map((id) => results.find((l) => l.id === id)).filter(Boolean) as Listing[];
    return featured.length ? featured : results.slice(0, 3);
  }, [results, searching]);
  const visible = searching ? list.slice(0, shown) : list;
  const counts = useMemo(() => Object.fromEntries(TABS.map(([k]) => [k, k === 'all' ? all.length : all.filter((l) => l.cat === k).length])), [all]);

  const band = PRICE_BANDS.findIndex((b) => b.min === q.minPrice && b.max === q.maxPrice);
  const set = (patch: Partial<ListingQuery>) => setQ((p) => ({ ...p, ...patch }));
  const submitText = (e: React.FormEvent) => { e.preventDefault(); set({ text: text.trim() || undefined, town: undefined }); };
  const clear = () => { setText(''); setQ(base); };

  const openListing = (l: Listing) => {
    setOpen(l);
    history.pushState(null, '', `#listing-${l.id}`);
    pushed.current = true;
  };
  const close = () => {
    setOpen(null);
    if (pushed.current) { pushed.current = false; history.back(); }
    else if (window.location.hash.startsWith('#listing-')) history.replaceState(null, '', '#listings');
  };
  /** A listing's buttons: close it without stepping back, so the page can scroll to the form. */
  const askAbout = (message: string, topic?: string) => {
    pushed.current = false;
    history.replaceState(null, '', '#listings');
    setOpen(null);
    askMatt(message, topic);
  };

  const away = outOfState(q.text);
  const rentals = q.cat === 'cabin' || q.feature === 'str-ok' || !!parseText(q.text ?? '').rental;
  const filtered = JSON.stringify(q) !== JSON.stringify(base);

  return (
    <section className="listings" id="listings" aria-labelledby="listings-h">
      <div className="listings__head">
        <div className="listings__title">
          <span className="eyebrow eyebrow--orange">{eyebrow ?? (searching ? 'SEARCH' : 'FEATURED')}</span>
          <Title id="listings-h">{heading}</Title>
        </div>
        <div className="pilltabs" role="tablist" aria-label="Filter listings">
          {TABS.map(([k, label]) => (
            <button key={k} role="tab" aria-selected={k === (q.cat ?? 'all')} className={k === (q.cat ?? 'all') ? 'is-on' : ''} onClick={() => set({ cat: k })}>
              {label}
              {all.length > 0 && <span className="pilltabs__n">{counts[k]}</span>}
            </button>
          ))}
        </div>
      </div>

      <form className="lsearch" onSubmit={submitText} role="search" aria-label="Search listings">
        <label className="sr-only" htmlFor="ls-text">Town, lake, ZIP or keyword</label>
        <input id="ls-text" type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Town, lake, ZIP or keyword" />
        <label className="sr-only" htmlFor="ls-price">Price</label>
        <select id="ls-price" value={band < 0 ? 0 : band} onChange={(e) => { const b = PRICE_BANDS[+e.target.value]; set({ minPrice: b.min, maxPrice: b.max }); }}>
          {PRICE_BANDS.map((b, i) => <option key={b.label} value={i}>{b.label}</option>)}
        </select>
        <label className="sr-only" htmlFor="ls-beds">Bedrooms</label>
        <select id="ls-beds" value={q.minBeds ?? 0} onChange={(e) => set({ minBeds: +e.target.value || undefined })}>
          <option value={0}>Any beds</option>
          {[1, 2, 3, 4].map((n) => <option key={n} value={n}>{n}+ beds</option>)}
        </select>
        <label className="sr-only" htmlFor="ls-acres">Acreage</label>
        <select id="ls-acres" value={q.minAcres ?? 0} onChange={(e) => set({ minAcres: +e.target.value || undefined })}>
          <option value={0}>Any acreage</option>
          {[1, 5, 10, 20].map((n) => <option key={n} value={n}>{n}+ acres</option>)}
        </select>
        <label className="sr-only" htmlFor="ls-sort">Sort</label>
        <select id="ls-sort" value={q.sort ?? 'featured'} onChange={(e) => set({ sort: e.target.value as SortKey })}>
          {SORTS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
        </select>
        <button type="submit">Search</button>
      </form>

      <div className="lstatus" role="status" aria-live="polite">
        {provider.isSample && <span className="sample-note">INCLUDES SAMPLE LISTINGS · Live listings will come from the team&rsquo;s Lofty IDX feed.</span>}
        {searching && results && (
          <span className="lstatus__count">
            {list.length} {list.length === 1 ? 'match' : 'matches'}{describe(q) ? ` for ${describe(q)}` : ''}
            {filtered && <button type="button" onClick={clear}>Clear</button>}
          </span>
        )}
      </div>

      {err && <p className="lempty">Listings couldn&rsquo;t load right now. Please try again, or ask Matt directly.</p>}
      {!err && results && rentals && list.length > 0 && (
        <p className="lnote">Planning to rent it out? <Link href="/second-homes/">See the rules and taxes by county →</Link></p>
      )}
      {!err && results && list.length === 0 && (
        <div className="lempty">
          {away ? (
            <>
              <p>{away.place} is in {away.state}. Matt is licensed in North Carolina, and he&rsquo;ll introduce you to a {away.state} agent he trusts.</p>
              <div className="lempty__ctas">
                <button type="button" onClick={clear}>Show homes on the NC side</button>
                <button type="button" className="lempty__ask" onClick={() => askMatt(`I'm interested in ${away.place}, ${away.state}. Please connect me with a ${away.state} agent you trust.`, 'Just a question')}>Get a {away.state} agent referral</button>
              </div>
            </>
          ) : all.length === 0 ? (
            <>
              <p>Tell Matt your budget and he&rsquo;ll text you what fits.</p>
              <div className="lempty__ctas">
                <button type="button" className="lempty__ask" onClick={() => askMatt('Please send me homes that fit. My budget and what matters most: ', FIT_TOPIC)}>Tell Matt what you want</button>
              </div>
            </>
          ) : (
            <>
              <p>Nothing matches that today. Tell Matt what you&rsquo;re after and he&rsquo;ll watch for it.</p>
              <div className="lempty__ctas">
                <button type="button" onClick={clear}>Show all listings</button>
                <button type="button" className="lempty__ask" onClick={() => askMatt(`I'm looking for: ${describe(q) || 'something specific'}. Can you let me know when something comes up?`, FIT_TOPIC)}>Ask Matt to watch for it</button>
              </div>
            </>
          )}
        </div>
      )}

      <div className="listings__grid">
        {visible.map((l) => (
          <article key={l.id} className="listing" onClick={() => openListing(l)}>
            <div className="listing__img">
              {l.photos[0] ? <img src={asset(l.photos[0])} alt={`${l.title}, ${l.town}, ${l.state}`} loading="lazy" /> : <PhotoSlot label={l.photoHint} />}
              <span className="listing__tag">{l.tag}</span>
              {l.sample && <span className="listing__sample">SAMPLE</span>}
              <Badge l={l} />
            </div>
            <div className="listing__body">
              <Price l={l} className="listing__price" />
              <h3 className="listing__title">
                <a href={`#listing-${l.id}`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); openListing(l); }}>{l.title}</a>
              </h3>
              <span className="listing__loc">{l.town}, {l.state} · {l.county}</span>
              <span className="listing__facts">{factsLine(l)}</span>
              <span className="listing__meta">{l.meta.join(' · ')}</span>
              <span className="listing__courtesy">
                LISTING COURTESY OF <Ph value={l.listingFirm ?? SITE.listingFirm} label={PH.listingFirm} />
              </span>
            </div>
          </article>
        ))}
      </div>

      {searching && list.length > shown && (
        <button type="button" className="lmore" onClick={() => setShown((s) => s + PAGE)}>
          Show {Math.min(PAGE, list.length - shown)} more
        </button>
      )}

      <div className="listings__foot">
        {browse ? (
          <button type="button" className="listings__alert" onClick={() => askMatt(`Please email me new listings${describe(q) ? ` like these: ${describe(q)}` : ' as they come up'}.`, FIT_TOPIC)}>Email me new listings like these →</button>
        ) : (
          <a className="listings__alert" href="#alerts">Get new listings by email →</a>
        )}
        {idxSearchHref(q) ? (
          <a href={idxSearchHref(q)!} rel="noopener">{searching ? 'See every match on the MLS →' : 'Search all homes for sale →'}</a>
        ) : (
          <a href="#listings" onClick={(e) => { e.preventDefault(); setText(''); setQ({ cat: 'all', sort: 'price-asc', minPrice: 0 }); }}>
            Search all homes for sale →
          </a>
        )}
      </div>

      {open && <ListingDetail listing={open} onClose={close} onAsk={askAbout} />}
    </section>
  );
}
