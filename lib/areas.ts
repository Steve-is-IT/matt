// "Homes for sale in <town>" landing pages (/homes-for-sale/<slug>/).
// Short by design: listings first, a few facts, what's nearby, three answers.
// Facts come from data Matt already keeps (towns, county tax rates, rental rules, places).
import { TOWNS, type Town } from './data';
import { PLACES, type Place } from './places';
import { COMPARE } from './compare';
import rentals from '../content/rentals.json';
import type { ListingQuery } from './listings';

export type Area = {
  slug: string;
  kind: 'town' | 'lake';
  name: string; // "Murphy" / "Hiwassee Lake"
  h1: string;
  title: string; // <title>, before the site suffix
  description: string;
  lede: string;
  county: 'Cherokee' | 'Clay' | 'Graham';
  town: Town; // nearest town, for elevation and drive times
  query: ListingQuery;
  lat: number;
  lon: number;
  /** Extra rows for "at a glance". Checked December 2026. */
  facts: [string, string][];
};

const HOSPITAL: Record<string, string> = {
  Hayesville: 'Chatuge Regional in Hiawassee, GA, and Erlanger Western Carolina in Murphy, both with 24-hour emergency care',
  Robbinsville: 'Erlanger Western Carolina in Murphy, about 45 min, with 24-hour emergency care',
};
const HOSPITAL_DEFAULT = 'Erlanger Western Carolina in Murphy, with 24-hour emergency care';
const TVA_DOCKS = 'TVA approval is needed for docks and shoreline work, and not every lot can have a dock. Permits don’t transfer on their own when a home sells.';
const LAKE_FACTS: Record<string, [string, string][]> = {
  'hiwassee-lake-nc': [['Water level', 'Varies about 43 ft between summer and winter in a normal year, so see the dock at both'], ['Docks', TVA_DOCKS]],
  'lake-chatuge-nc': [['Water level', 'About 1,926 ft in summer and 1,918 ft in winter. TVA is studying dam repairs that could mean lower off-season levels for a time; ask Matt for the latest'], ['Docks', TVA_DOCKS]],
  'lake-santeetlah-nc': [['Water level', 'Kept high in summer and drawn down from fall into early spring'], ['Docks', 'Not a TVA lake: Brookfield Smoky Mountain Hydropower runs it and has its own pier and shoreline permits']],
};

const T = (name: string) => TOWNS.find((t) => t.name === name)!;

const town = (name: string, county: Area['county'], lede: string): Area => {
  const t = T(name);
  return {
    slug: `${t.slug}-nc`,
    kind: 'town',
    name,
    h1: `${name}, NC homes for sale`,
    title: `${name}, NC Homes for Sale: Cabins, Land & Mountain Homes`,
    description: `Homes, cabins and land for sale in ${name}, NC (${county} County). ${t.note} Listings, property tax, rental rules and drive times from a local broker.`,
    lede,
    county,
    town: t,
    query: { town: name },
    lat: t.lat,
    lon: t.lon,
    facts: [['Hospital', HOSPITAL[name] ?? HOSPITAL_DEFAULT]],
  };
};

const lake = (slug: string, name: string, near: string, county: Area['county'], lat: number, lon: number, text: string, lede: string): Area => ({
  slug,
  kind: 'lake',
  name,
  h1: `${name} homes for sale`,
  title: `${name} Homes for Sale: Lakefront & Lake-View, ${near}, NC`,
  description: `Lakefront and lake-view homes, cabins and lots for sale on ${name} near ${near}, NC (${county} County). Dock rules, property tax and rental rules from a local broker.`,
  lede,
  county,
  town: T(near),
  query: { text },
  lat,
  lon,
  facts: LAKE_FACTS[slug],
});

export const AREAS_PAGES: Area[] = [
  town('Murphy', 'Cherokee', 'The Cherokee County seat, where the Hiwassee and Valley rivers meet. Walkable downtown, Hiwassee Lake ten minutes out, and Georgia and Tennessee both within half an hour.'),
  town('Hayesville', 'Clay', 'A courthouse-square town on the north shore of Lake Chatuge, with the lowest property tax rate of the three North Carolina counties.'),
  town('Andrews', 'Cherokee', 'A valley town under the Snowbird Mountains: bigger lots, a quiet main street, and good value for land.'),
  town('Robbinsville', 'Graham', 'Graham County seat beside Lake Santeetlah, Joyce Kilmer forest and the Cherohala Skyway. About as close to wilderness as a town gets.'),
  town('Brasstown', 'Clay', 'Farmland, river bottoms and the John C. Campbell Folk School, between Murphy and Hayesville.'),
  town('Marble', 'Cherokee', 'A quiet valley community between Murphy and Andrews, with pasture, woods and room to spread out.'),
  lake('hiwassee-lake-nc', 'Hiwassee Lake', 'Murphy', 'Cherokee', 35.15, -84.18, 'Hiwassee', 'A long, deep TVA lake ten minutes from Murphy, mostly wooded shoreline and national forest. Dock permits and winter drawdown are the two things to understand first.'),
  lake('lake-chatuge-nc', 'Lake Chatuge', 'Hayesville', 'Clay', 35.0, -83.79, 'Chatuge', 'A TVA lake shared with Georgia, ringed by mountain views. The North Carolina side sits in Clay County, with low property taxes and an easy drive to Hayesville.'),
  lake('lake-santeetlah-nc', 'Lake Santeetlah', 'Robbinsville', 'Graham', 35.36, -83.86, 'Santeetlah', 'A quiet lake surrounded by Nantahala National Forest, near Robbinsville. Few private lots, lots of coves, and some of the best views in the region.'),
];

export const areaBySlug = (slug: string) => AREAS_PAGES.find((a) => a.slug === slug);
export const areaHref = (a: Area) => `/homes-for-sale/${a.slug}/`;
export const townArea = (name: string) => AREAS_PAGES.find((a) => a.kind === 'town' && a.name === name);

/** Rough distance in miles. */
const miles = (aLat: number, aLon: number, bLat: number, bLon: number) => {
  const dy = (aLat - bLat) * 69;
  const dx = (aLon - bLon) * 69 * Math.cos(((aLat + bLat) / 2) * (Math.PI / 180));
  return Math.hypot(dx, dy);
};

/** The closest places on the Things to Do map (skipping other towns). */
export function nearby(a: Area, n = 5): (Place & { mi: number })[] {
  return PLACES.filter((p) => !p.cats.includes('towns'))
    .map((p) => ({ ...p, mi: miles(a.lat, a.lon, p.lat, p.lon) }))
    .sort((x, y) => x.mi - y.mi)
    .slice(0, n);
}

export function countyFacts(a: Area) {
  const nc = COMPARE.states.find((s) => s.k === 'NC');
  const rate = nc?.counties.find((c) => c.name === a.county)?.rate;
  const str = rentals.counties.find((c) => c.state === 'NC' && c.name === `${a.county} County`);
  return { rate, str };
}
