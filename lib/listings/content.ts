import type { Listing } from './types';
import all from '../generated/listings.json';
import featured from '../../content/featured.json';
import { SITE } from '../site';

/**
 * Listings Matt manages in the admin (content/listings/*.json, collected by
 * scripts/build-content.mjs). Entries marked "sample" are placeholders and are
 * hidden once "Show sample listings" is turned off in Site settings.
 */
export const MANUAL_LISTINGS: Listing[] = (all as Listing[]).filter((l) => SITE.showSampleListings || !l.sample);

const has = (id?: string | null) => !!id && MANUAL_LISTINGS.some((l) => l.id === id);
const first = MANUAL_LISTINGS.find((l) => l.status !== 'sold')?.id ?? '';

/** The cards shown on the home page before anyone searches. */
export const FEATURED_IDS: string[] = (featured.homePage ?? []).filter(has);
/** The one home spotlighted in the Buy page header. */
export const SPOTLIGHT_ID: string = has(featured.buyHeader) ? featured.buyHeader : first;
/** The listing shown in the Lakes & Land header. */
export const LAKES_ID: string = has(featured.lakesHeader)
  ? featured.lakesHeader
  : MANUAL_LISTINGS.find((l) => l.cat === 'lake')?.id ?? SPOTLIGHT_ID;
