// Things to Do data: places Matt manages in the admin (content/places/*.json),
// collected at build time by scripts/build-content.mjs.
import RAW from './generated/places.json';
import { areaKey, type StateKey } from './data';

export type Season = 'spring' | 'summer' | 'fall' | 'winter';
export type CatKey =
  | 'lakes' | 'rivers' | 'hiking' | 'drives' | 'towns' | 'food' | 'festivals' | 'arts'
  | 'golf' | 'fishing' | 'hunting' | 'history' | 'family' | 'casinos' | 'trains';

export type Place = {
  id: string; name: string; cats: CatKey[]; state: StateKey; county: string; town: string;
  lat: number; lon: number; blurb: string; url?: string; when?: string; season: Season[];
  photo?: string; featured: boolean;
};

export const PLACES = RAW as Place[];

/** Category labels and map colours, grouped in families so the map stays readable. */
export const CATS: { key: CatKey; label: string; color: string }[] = [
  { key: 'lakes', label: 'Lakes', color: '#6FA7C0' },
  { key: 'rivers', label: 'Rivers & whitewater', color: '#6FA7C0' },
  { key: 'fishing', label: 'Fishing', color: '#6FA7C0' },
  { key: 'hiking', label: 'Hiking & waterfalls', color: '#9DBB6E' },
  { key: 'drives', label: 'Scenic drives', color: '#9DBB6E' },
  { key: 'hunting', label: 'Hunting', color: '#9DBB6E' },
  { key: 'towns', label: 'Small towns', color: '#E3A35C' },
  { key: 'food', label: 'Food & orchards', color: '#E3A35C' },
  { key: 'arts', label: 'Arts & music', color: '#E3A35C' },
  { key: 'festivals', label: 'Festivals', color: '#E06A4A' },
  { key: 'family', label: 'Family days', color: '#E06A4A' },
  { key: 'history', label: 'History', color: '#D6C7A8' },
  { key: 'trains', label: 'Train rides', color: '#D6C7A8' },
  { key: 'golf', label: 'Golf', color: '#D6C7A8' },
  { key: 'casinos', label: 'Casino', color: '#D6C7A8' },
];
export const CAT = Object.fromEntries(CATS.map((c) => [c.key, c])) as Record<CatKey, (typeof CATS)[number]>;

/** Starting points in the page header: each sets a group of categories. */
export const GROUPS: { label: string; text: string; cats: CatKey[] }[] = [
  { label: 'On the water', text: 'Lakes, whitewater, trout', cats: ['lakes', 'rivers', 'fishing'] },
  { label: 'Trails & waterfalls', text: 'Old growth, balds, falls', cats: ['hiking'] },
  { label: 'Scenic drives', text: 'Skyways and byways', cats: ['drives', 'trains'] },
  { label: 'Towns & food', text: 'Main streets, orchards', cats: ['towns', 'food', 'arts'] },
  { label: 'Festivals', text: 'Fairs and fall weekends', cats: ['festivals'] },
  { label: 'Family days', text: 'Easy wins for all ages', cats: ['family'] },
];

export const LEGEND: { label: string; color: string }[] = [
  { label: 'WATER', color: '#6FA7C0' },
  { label: 'OUTDOORS', color: '#9DBB6E' },
  { label: 'TOWNS & FOOD', color: '#E3A35C' },
  { label: 'EVENTS & FAMILY', color: '#E06A4A' },
  { label: 'HISTORY & MORE', color: '#D6C7A8' },
];

export const SEASONS: { key: Season; label: string; note: string }[] = [
  { key: 'spring', label: 'Spring', note: 'Waterfalls run full, wildflowers line the trails and the trout streams wake up.' },
  { key: 'summer', label: 'Summer', note: 'Lake season. Boats, swimming coves, whitewater and Fourth of July on the square.' },
  { key: 'fall', label: 'Fall', note: 'Color on the skyways, apples in Ellijay and a festival nearly every weekend.' },
  { key: 'winter', label: 'Winter', note: 'Quiet roads, craft classes, shows in town and trout that bite year-round.' },
];

export const placeArea = (p: Pick<Place, 'county' | 'state'>) => areaKey(p.county, p.state);
export const placeColor = (p: Place) => CAT[p.cats[0]]?.color ?? '#D6C7A8';

/** Counties that have places, in a sensible order: NC, then GA, then TN. */
export const AREAS = (() => {
  const seen = new Map<string, { key: string; label: string; state: StateKey; n: number }>();
  for (const p of PLACES) {
    const key = placeArea(p);
    const a = seen.get(key) ?? { key, label: `${p.county} Co., ${p.state}`, state: p.state, n: 0 };
    a.n++;
    seen.set(key, a);
  }
  const order: StateKey[] = ['NC', 'GA', 'TN'];
  return [...seen.values()].sort((a, b) => order.indexOf(a.state) - order.indexOf(b.state) || b.n - a.n);
})();
