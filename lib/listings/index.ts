import { SITE } from '../site';
import { MANUAL_LISTINGS } from './content';
import { filterListings } from './search';
import { fromReso } from './reso';
import type { ListingProvider } from './types';

export * from './types';

/** Listings entered in the admin (plus sample listings while those are switched on). */
export const manualProvider: ListingProvider = {
  name: 'manual',
  isSample: MANUAL_LISTINGS.some((l) => l.sample),
  async search(q) { return filterListings(MANUAL_LISTINGS, q); },
  async get(id) { return MANUAL_LISTINGS.find((l) => l.id === id) ?? null; },
};

/**
 * IDX feed (The Poltrock Team's Lofty IDX, or any RESO feed). Turned on by
 * "IDX listings feed URL" in Site settings. The URL should be a small proxy that
 * holds the API key (never put a key in browser code) and answers:
 *   GET {feed}?text=&cat=&minPrice=&maxPrice=&minBeds=&minAcres=&town=&sort=  -> JSON array of records
 *   GET {feed}/{id}                                                           -> one record
 * Records are mapped by fromReso (lib/listings/reso.ts). Admin listings are shown first.
 */
export const feedProvider: ListingProvider = {
  name: 'idx',
  isSample: manualProvider.isSample,
  async search(q) {
    const mine = await manualProvider.search(q);
    const url = SITE.idx.feedUrl;
    if (!url) return mine;
    try {
      const params = new URLSearchParams(Object.entries(q).filter(([, v]) => v != null && v !== '').map(([k, v]) => [k, String(v)]));
      const res = await fetch(`${url}?${params}`);
      if (!res.ok) return mine;
      const body = await res.json();
      // Matt is licensed in North Carolina only: Georgia and Tennessee listings are left out.
      const idx = ((Array.isArray(body) ? body : body.value ?? body.listings ?? []) as Record<string, unknown>[]).map(fromReso).filter((l) => l.state === 'NC');
      const seen = new Set(mine.map((l) => l.mlsId).filter(Boolean));
      return [...mine, ...idx.filter((l) => !l.mlsId || !seen.has(l.mlsId))];
    } catch {
      return mine;
    }
  },
  async get(id) {
    const own = await manualProvider.get(id);
    const url = SITE.idx.feedUrl;
    if (own || !url) return own;
    try {
      const res = await fetch(`${url}/${encodeURIComponent(id)}`);
      const l = res.ok ? fromReso(await res.json()) : null;
      return l && l.state === 'NC' ? l : null;
    } catch {
      return null;
    }
  },
};

/** The one switch: admin listings only until a feed URL is set in Site settings. */
export const listings: ListingProvider = SITE.idx.feedUrl ? feedProvider : manualProvider;
