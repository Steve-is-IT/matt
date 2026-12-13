/**
 * The site's own listing shape. Every source (sample data today, the team's
 * Lofty IDX feed later) is mapped into this, so the UI never changes.
 */
export type ListingCat = 'lake' | 'land' | 'cabin' | 'home';
export type Feature = 'lakefront' | 'lake-access' | 'views' | 'creek' | 'river' | 'barn' | 'fiber' | 'paved-road' | 'str-ok' | 'dock';

export type Listing = {
  id: string;
  mlsId?: string;
  sample: boolean; // true = placeholder data, shown with a SAMPLE badge
  status: 'active' | 'pending' | 'sold';
  cat: ListingCat;
  tag: string; // short badge on the photo, e.g. LAKEFRONT, 22 ACRES
  price: number;
  title: string;
  address?: string;
  town: string;
  county: string;
  state: 'NC' | 'GA' | 'TN';
  zip: string;
  lake?: string;
  beds?: number;
  baths?: number;
  sqft?: number;
  acres: number;
  features: Feature[];
  meta: string[]; // mono line: road, water, utilities
  description: string;
  photos: string[]; // URLs; empty = photo placeholder
  photoHint: string; // what the placeholder photo should show
  listingFirm: string | null; // IDX: "Listing courtesy of"
  updated?: string;
  // Matt's own listings only (never IDX listings from other firms):
  featured?: boolean; // show first on the home page
  badge?: string; // highlight badge, e.g. "Price reduced"
  originalPrice?: number; // shown crossed out after a real reduction
  priceNote?: string; // short note under the price
};

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'acres-desc';

export type ListingQuery = {
  text?: string; // town, lake, ZIP, or words in the title
  cat?: ListingCat | 'all';
  minPrice?: number;
  maxPrice?: number;
  minAcres?: number;
  minBeds?: number;
  feature?: Feature;
  town?: string;
  sort?: SortKey;
};

export interface ListingProvider {
  readonly name: string;
  readonly isSample: boolean;
  search(q: ListingQuery): Promise<Listing[]>;
  get(id: string): Promise<Listing | null>;
}
