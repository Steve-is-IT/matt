import type { Listing } from '../lib/listings/types';
import { fmtPrice } from '../lib/listings/search';

/** Price, with "was" price and note when Matt has set them on his own listing. */
export function Price({ l, className = 'listing__price' }: { l: Listing; className?: string }) {
  const was = l.originalPrice && l.originalPrice > l.price ? l.originalPrice : null;
  return (
    <span className="lprice">
      <span className={className}>{fmtPrice(l.price)}</span>
      {was && <s className="lprice__was" aria-label={`Was ${fmtPrice(was)}`}>{fmtPrice(was)}</s>}
      {l.priceNote && <span className="lprice__note">{l.priceNote}</span>}
    </span>
  );
}

/** Orange highlight badge on the photo (New listing, Price reduced, Open house...). */
export function Badge({ l }: { l: Listing }) {
  return l.badge ? <span className={`lbadge lbadge--${l.badge.toLowerCase().replace(/[^a-z]+/g, '-')}`}>{l.badge}</span> : null;
}
