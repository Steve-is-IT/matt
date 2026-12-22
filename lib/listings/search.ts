import type { Listing, ListingQuery } from './types';
import { TOWNS } from '../data';

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();

/** Everyday search words, turned into filters. "cabin under 400k" → cabins up to $400,000. */
const FILLER = new Set(['nc', 'north', 'carolina', 'the', 'near', 'in', 'on', 'at', 'a', 'an', 'and', 'with', 'for', 'sale', 'of', 'to', 'around', 'by', 'property', 'properties', 'real', 'estate', 'listing', 'listings', 'area', 'county', 'town', 'my', 'short', 'term']);
const HOME_WORDS = new Set(['home', 'homes', 'house', 'houses']);
const LAKE_WORDS = new Set(['lake', 'lakes', 'lakefront', 'lakeside', 'lakehouse', 'waterfront']);
const RENTAL_WORDS = new Set(['airbnb', 'vrbo', 'str', 'rental', 'rentals', 'rent']);
const LAKE_NAMES = ['hiwassee', 'chatuge', 'santeetlah', 'apalachia', 'fontana', 'nottely'];
const PLACE_WORDS = [...new Set([...TOWNS.flatMap((t) => t.name.toLowerCase().split(' ')), ...LAKE_NAMES])];

/** Letters to change to get from a to b. */
function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}
/** "hayesvile" → "hayesville". Only long words, one letter off. Hiwassee (NC) and Hiawassee (GA) are both real, so exact spellings always win. */
const respell = (w: string) => (w.length < 6 || PLACE_WORDS.includes(w) ? w : PLACE_WORDS.find((p) => distance(w, p) === 1) ?? w);

const amount = (n: string, unit?: string) => {
  const v = parseFloat(n.replace(/,/g, ''));
  if (unit?.startsWith('m')) return v * 1e6;
  return unit || v < 10000 ? v * 1000 : v;
};

export type ParsedText = { words: string[]; maxPrice?: number; minPrice?: number; minAcres?: number; minBeds?: number; lake?: boolean; rental?: boolean; noLand?: boolean };
export function parseText(text: string): ParsedText {
  const out: ParsedText = { words: [] };
  let t = ` ${text.toLowerCase()} `;
  t = t.replace(/(\d+(?:\.\d+)?)\s*\+?\s*(?:acres?|ac)\b/g, (_, n) => { out.minAcres = +n; return ' '; });
  t = t.replace(/(\d)\s*\+?\s*(?:beds?|bedrooms?|br|bd)\b/g, (_, n) => { out.minBeds = +n; return ' '; });
  t = t.replace(/\b(under|below|less than|up to|max)\s*\$?\s*(\d[\d,.]*)\s*(k|m|million|thousand)?\b/g, (_, _w, n, u) => { out.maxPrice = amount(n, u); return ' '; });
  t = t.replace(/\b(over|above|more than|at least)\s*\$?\s*(\d[\d,.]*)\s*(k|m|million|thousand)?\b/g, (_, _w, n, u) => { out.minPrice = amount(n, u); return ' '; });
  const words = norm(t).split(' ').filter(Boolean).map(respell);
  const namedLake = words.some((w) => LAKE_NAMES.includes(w));
  for (const w of words) {
    if (HOME_WORDS.has(w)) out.noLand = true;
    else if (LAKE_WORDS.has(w)) { if (!namedLake || w !== 'lake') out.lake = true; if (w === 'lakehouse') out.noLand = true; }
    else if (RENTAL_WORDS.has(w)) out.rental = true;
    else if (!FILLER.has(w)) out.words.push(w);
  }
  return out;
}

/** A search for a Georgia or Tennessee town or ZIP. Matt is licensed in North Carolina only, so those get a referral instead of "no matches". */
export function outOfState(text: string | undefined): { place: string; state: 'Georgia' | 'Tennessee' } | null {
  if (!text) return null;
  const t = ` ${norm(text).split(' ').map(respell).join(' ')} `;
  const town = TOWNS.find((x) => x.st !== 'NC' && t.includes(` ${x.name.toLowerCase()} `));
  if (town) return { place: town.name, state: town.st === 'GA' ? 'Georgia' : 'Tennessee' };
  const zip = /\b(\d{5})\b/.exec(t)?.[1];
  if (zip && /^(30|31|398|399)/.test(zip)) return { place: zip, state: 'Georgia' };
  if (zip && /^(37|380|381|382|383|384|385)/.test(zip)) return { place: zip, state: 'Tennessee' };
  return null;
}

/** Client-side filtering used by the sample provider (Lofty does its own server-side). */
export function filterListings(all: Listing[], q: ListingQuery): Listing[] {
  const p = parseText(q.text ?? '');
  let out = all.filter((l) => {
    if (l.status === 'sold') return false;
    if (q.cat && q.cat !== 'all' && l.cat !== q.cat) return false;
    if (q.minPrice != null && l.price < q.minPrice) return false;
    if (q.maxPrice != null && l.price > q.maxPrice) return false;
    if (q.minAcres != null && l.acres < q.minAcres) return false;
    if (q.minBeds != null && (l.beds ?? 0) < q.minBeds) return false;
    if (q.feature && !l.features.includes(q.feature)) return false;
    if (q.town && l.town !== q.town) return false;
    if (p.minPrice != null && l.price < p.minPrice) return false;
    if (p.maxPrice != null && l.price > p.maxPrice) return false;
    if (p.minAcres != null && l.acres < p.minAcres) return false;
    if (p.minBeds != null && (l.beds ?? 0) < p.minBeds) return false;
    if (p.noLand && l.cat === 'land') return false;
    if (p.lake && l.cat !== 'lake' && !l.features.includes('lakefront')) return false;
    if (p.rental && !l.features.includes('str-ok')) return false;
    if (p.words.length) {
      const hay = norm([l.title, l.town, l.county, l.zip, l.lake ?? '', l.tag, l.description].join(' '));
      if (!p.words.every((w) => hay.includes(w) || (w.length > 4 && w.endsWith('s') && hay.includes(w.slice(0, -1))))) return false;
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
  { label: 'Up to $300K', max: 300000 },
  { label: 'Up to $400K', max: 400000 },
  { label: 'Up to $500K', max: 500000 },
  { label: 'Up to $600K', max: 600000 },
  { label: 'Up to $800K', max: 800000 },
  { label: 'Up to $1M', max: 1000000 },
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
