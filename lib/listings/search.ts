import type { Listing, ListingQuery } from './types';

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

/** Client-side filtering used by the sample provider (Lofty does its own server-side). */
export function filterListings(all: Listing[], q: ListingQuery): Listing[] {
  const words = q.text ? norm(q.text).split(' ').filter((w) => w && !['nc', 'lake', 'the', 'near', 'in'].includes(w)) : [];
  let out = all.filter((l) => {
    if (l.status === 'sold') return false;
    if (q.cat && q.cat !== 'all' && l.cat !== q.cat) return false;
    if (q.minPrice != null && l.price < q.minPrice) return false;
    if (q.maxPrice != null && l.price > q.maxPrice) return false;
    if (q.minAcres != null && l.acres < q.minAcres) return false;
    if (q.minBeds != null && (l.beds ?? 0) < q.minBeds) return false;
    if (q.feature && !l.features.includes(q.feature)) return false;
    if (q.town && l.town !== q.town) return false;
    if (words.length) {
      const hay = norm([l.title, l.town, l.county, l.zip, l.lake ?? '', l.tag, l.description].join(' '));
      if (!words.every((w) => hay.includes(w))) return false;
    }
    return true;
  });
  switch (q.sort) {
    case 'price-asc': out = [...out].sort((a, b) => a.price - b.price); break;
    case 'price-desc': out = [...out].sort((a, b) => b.price - a.price); break;
    case 'acres-desc': out = [...out].sort((a, b) => b.acres - a.acres); break;
  }
  return out;
}

export const PRICE_BANDS: { label: string; min?: number; max?: number }[] = [
  { label: 'Any price' },
  { label: 'Under $300K', max: 300000 },
  { label: '$300K–$500K', min: 300000, max: 500000 },
  { label: '$500K–$800K', min: 500000, max: 800000 },
  { label: '$800K+', min: 800000 },
];

export const fmtPrice = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
export function factsLine(l: Listing) {
  const parts: string[] = [];
  if (l.beds) parts.push(`${l.beds} bd`);
  if (l.baths) parts.push(`${l.baths} ba`);
  if (l.sqft) parts.push(`${l.sqft.toLocaleString('en-US')} sq ft`);
  parts.push(`${l.acres} ac`);
  return parts.join(' · ');
}
