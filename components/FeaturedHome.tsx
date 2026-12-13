import { listings } from '../lib/listings';
import { SPOTLIGHT_ID, MANUAL_LISTINGS } from '../lib/listings/content';
import { asset } from '../lib/asset';
import { factsLine } from '../lib/listings/search';
import { SITE, PH } from '../lib/site';
import { Ph, PhotoSlot } from './Ph';
import { Price, Badge } from './Price';

/** One spotlighted listing for a page header. Opens the listing detail on the same page. */
export async function FeaturedHome({ id = SPOTLIGHT_ID, tag = 'FEATURED HOME' }: { id?: string; tag?: string } = {}) {
  const l = (await listings.get(id)) ?? (MANUAL_LISTINGS[0] ?? null);
  if (!l) return null;
  return (
    <a className="fhome" href={`#listing-${l.id}`}>
      <div className="fhome__img">
        {l.photos[0] ? <img src={asset(l.photos[0])} alt={`${l.title}, ${l.town}, ${l.state}`} /> : <PhotoSlot label={l.photoHint} />}
        <span className="fhome__tag">{tag}</span>
        {l.sample && <span className="listing__sample">SAMPLE</span>}
        <Badge l={l} />
      </div>
      <div className="fhome__body">
        <Price l={l} className="fhome__price" />
        <span className="fhome__title">{l.title}</span>
        <span className="fhome__loc">{l.town}, {l.state} · {l.county}</span>
        <span className="fhome__facts">{factsLine(l)}</span>
        <span className="fhome__row">
          <span className="fhome__courtesy">COURTESY OF <Ph value={l.listingFirm ?? SITE.listingFirm} label={PH.listingFirm} /></span>
          <span className="fhome__go">View details →</span>
        </span>
      </div>
    </a>
  );
}
