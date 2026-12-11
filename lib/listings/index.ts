import { SITE } from '../site';
import { SAMPLE_LISTINGS } from './sample';
import { filterListings } from './search';
import type { ListingProvider } from './types';

export * from './types';

/** Sample data, used until the Lofty IDX feed is configured. */
export const sampleProvider: ListingProvider = {
  name: 'sample',
  isSample: true,
  async search(q) { return filterListings(SAMPLE_LISTINGS, q); },
  async get(id) { return SAMPLE_LISTINGS.find((l) => l.id === id) ?? null; },
};

/**
 * Lofty IDX (The Poltrock Team). TODO when the team admin provides access:
 *  - set SITE.idx.feedUrl to a JSON endpoint (usually a small serverless proxy
 *    that holds the Lofty API key; never put the key in this browser code),
 *  - map each Lofty record into `Listing` in `fromLofty` below,
 *  - keep listingFirm filled from the record ("Listing courtesy of", IDX rule).
 * Until then it falls back to sample data so the page always works.
 */
export const loftyProvider: ListingProvider = {
  name: 'lofty',
  isSample: false,
  async search(q) {
    const url = SITE.idx.feedUrl;
    if (!url) return sampleProvider.search(q);
    const params = new URLSearchParams(Object.entries(q).filter(([, v]) => v != null && v !== '').map(([k, v]) => [k, String(v)]));
    const res = await fetch(`${url}?${params}`);
    if (!res.ok) throw new Error(`IDX ${res.status}`);
    return ((await res.json()) as unknown[]).map(fromLofty);
  },
  async get(id) {
    const url = SITE.idx.feedUrl;
    if (!url) return sampleProvider.get(id);
    const res = await fetch(`${url}/${encodeURIComponent(id)}`);
    return res.ok ? fromLofty(await res.json()) : null;
  },
};

function fromLofty(_raw: unknown): never {
  throw new Error('fromLofty: map the Lofty listing fields here once the feed format is known');
}

/** The one switch: sample data until the IDX feed URL is set in lib/site.ts. */
export const listings: ListingProvider = SITE.idx.feedUrl ? loftyProvider : sampleProvider;
