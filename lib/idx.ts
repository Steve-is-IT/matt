import { SITE } from './site';
import type { ListingQuery } from './listings/types';

const TYPE: Record<string, string> = { lake: 'waterfront', land: 'land', cabin: 'cabin', home: 'single-family' };

/**
 * Link to Matt's Lofty search for the same query. The admin URL may use
 * {q} {min} {max} {type} {beds} {acres}; query parameters left empty are dropped.
 * Returns null while no search URL is set.
 */
export function idxSearchHref(q: ListingQuery = {}): string | null {
  const tpl = SITE.idx.searchPageUrl;
  if (!tpl) return null;
  const vals: Record<string, string> = {
    q: q.text ?? q.town ?? '',
    min: q.minPrice ? String(q.minPrice) : '',
    max: q.maxPrice ? String(q.maxPrice) : '',
    type: q.cat && q.cat !== 'all' ? TYPE[q.cat] ?? '' : '',
    beds: q.minBeds ? String(q.minBeds) : '',
    acres: q.minAcres ? String(q.minAcres) : '',
  };
  const filled = tpl.replace(/\{(q|min|max|type|beds|acres)\}/g, (_, k: string) => encodeURIComponent(vals[k]));
  try {
    const u = new URL(filled);
    [...u.searchParams.keys()].forEach((k) => { if (!u.searchParams.get(k)) u.searchParams.delete(k); });
    return u.toString();
  } catch {
    return filled;
  }
}
