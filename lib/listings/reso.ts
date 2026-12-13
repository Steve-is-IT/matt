import type { Feature, Listing, ListingCat } from './types';

/**
 * Maps one record from an IDX feed into the site's Listing shape. It reads RESO
 * Data Dictionary names (what Lofty, Bridge, Spark and Trestle feeds use) and a
 * few common lower-case variants, so most feeds work without changes.
 */
type Raw = Record<string, unknown>;
const pick = (r: Raw, ...keys: string[]) => { for (const k of keys) { const v = r[k]; if (v != null && v !== '') return v; } return undefined; };
const num = (v: unknown) => (v == null || v === '' ? undefined : Number(v) || undefined);
const str = (v: unknown) => (v == null ? '' : String(v));

export function fromReso(r: Raw): Listing {
  const type = str(pick(r, 'PropertySubType', 'PropertyType', 'propertyType', 'type')).toLowerCase();
  const water = pick(r, 'WaterfrontYN', 'waterfront') === true || /lake|water/.test(str(pick(r, 'WaterfrontFeatures', 'View')).toLowerCase());
  const acres = num(pick(r, 'LotSizeAcres', 'lotSizeAcres', 'acres')) ?? 0;
  const cat: ListingCat = water ? 'lake' : /land|lot|farm/.test(type) ? 'land' : /cabin/.test(type + str(pick(r, 'ArchitecturalStyle'))) ? 'cabin' : 'home';
  const features: Feature[] = [];
  if (water) features.push('lakefront');
  if (str(pick(r, 'View')).length) features.push('views');
  const media = pick(r, 'Media', 'photos', 'images');
  const photos = Array.isArray(media) ? media.map((m) => (typeof m === 'string' ? m : str((m as Raw).MediaURL ?? (m as Raw).url))).filter(Boolean) : [];
  const status = str(pick(r, 'StandardStatus', 'status')).toLowerCase();
  const beds = num(pick(r, 'BedroomsTotal', 'beds'));
  const id = str(pick(r, 'ListingKey', 'ListingId', 'id', 'mlsId'));
  return {
    id,
    mlsId: str(pick(r, 'ListingId', 'mlsId')) || undefined,
    sample: false,
    status: status.includes('pend') || status.includes('contract') ? 'pending' : status.includes('closed') || status.includes('sold') ? 'sold' : 'active',
    cat,
    tag: water ? 'LAKEFRONT' : cat === 'land' ? `${acres} ACRES` : cat.toUpperCase(),
    price: num(pick(r, 'ListPrice', 'price')) ?? 0,
    title: str(pick(r, 'UnparsedAddress', 'address', 'title')) || 'Listing',
    address: str(pick(r, 'UnparsedAddress', 'address')) || undefined,
    town: str(pick(r, 'City', 'city')),
    county: str(pick(r, 'CountyOrParish', 'county')).replace(/ County$/i, ''),
    state: (str(pick(r, 'StateOrProvince', 'state')).toUpperCase() || 'NC') as Listing['state'],
    zip: str(pick(r, 'PostalCode', 'zip')),
    beds,
    baths: num(pick(r, 'BathroomsTotalInteger', 'BathroomsTotalDecimal', 'baths')),
    sqft: num(pick(r, 'LivingArea', 'sqft')),
    acres,
    features,
    meta: [str(pick(r, 'RoadSurfaceType')), str(pick(r, 'WaterSource')), str(pick(r, 'Sewer'))].filter(Boolean).slice(0, 3),
    description: str(pick(r, 'PublicRemarks', 'description')),
    photos,
    photoHint: '',
    listingFirm: str(pick(r, 'ListOfficeName', 'listOffice')) || null,
    updated: str(pick(r, 'ModificationTimestamp', 'updated')) || undefined,
  };
}
