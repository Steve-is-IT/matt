import { SITE } from '../site';
import { MANUAL_LISTINGS } from './content';
import { filterListings } from './search';
import type { Listing, ListingProvider } from './types';

export * from './types';

/** Listings entered in the admin (plus sample listings while those are switched on). */
export const manualProvider: ListingProvider = {
  name: 'manual',
  isSample: MANUAL_LISTINGS.some((l) => l.sample),
  async search(q) { return filterListings(MANUAL_LISTINGS, q); },
  async get(id) { return MANUAL_LISTINGS.find((l) => l.id === id) ?? null; },
};

/**
 * Lofty IDX (The Poltrock Team). TODO when the team admin provides access:
 *  - set SITE.idx.feedUrl to a JSON endpoint (usually a small serverless proxy
 *    that holds the Lofty API key; never put the key in this browser code),
 *  - map each Lofty record into `Listing` in `fromLofty` below,
 *  - keep listingFirm filled from the record ("Listing courtesy of", IDX rule).
 * Manual listings from the admin are always shown first, then IDX results.
 */
export const loftyProvider: ListingProvider = {
  name: 'lofty',
  isSample: manualProvider.isSample,
  async search(q) {
    const mine = await manualProvider.search(q);
    const url = SITE.idx.feedUrl;
    if (!url) return mine;
    const params = new URLSearchParams(Object.entries(q).filter(([, v]) => v != null && v !== '').map(([k, v]) => [k, String(v)]));
    const res = await fetch(`${url}?${params}`);
    if (!res.ok) return mine;
    const idx = ((await res.json()) as unknown[]).map(fromLofty);
    const seen = new Set(mine.map((l) => l.mlsId).filter(Boolean));
    return [...mine, ...idx.filter((l) => !l.mlsId || !seen.has(l.mlsId))];
  },
  async get(id) {
    const own = await manualProvider.get(id);
    const url = SITE.idx.feedUrl;
    if (own || !url) return own;
    const res = await fetch(`${url}/${encodeURIComponent(id)}`);
    return res.ok ? fromLofty(await res.json()) : null;
  },
};

function fromLofty(_raw: unknown): Listing {
  throw new Error('fromLofty: map the Lofty listing fields here once the feed format is known');
}

/** The one switch: admin listings only until the IDX feed URL is set in lib/site.ts. */
export const listings: ListingProvider = SITE.idx.feedUrl ? loftyProvider : manualProvider;
