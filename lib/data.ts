// Content data from the design handoff. Listings and tax rates are placeholders;
// drive times are approximate.

export type StateKey = 'NC' | 'GA' | 'TN';
export type Town = {
  name: string; st: StateKey; county: string; lon: number; lat: number;
  elev: string; atl: string; fm: string; note: string; side: 'l' | 'r'; coord: string; slug: string;
};

const RAW: [string, StateKey, string, number, number, string, string, string, string, 'l' | 'r'][] = [
  ['Murphy', 'NC', 'Cherokee Co.', -84.034, 35.087, '1,604', '2 hr', '—', 'Cherokee County seat. The Hiwassee and Valley rivers meet downtown, and Hiwassee Lake is ten minutes away.', 'r'],
  ['Andrews', 'NC', 'Cherokee Co.', -83.82, 35.2, '1,781', '2 hr 20', '25 min', 'A valley town below the Snowbird Mountains, with bigger lots and a quiet main street.', 'r'],
  ['Hayesville', 'NC', 'Clay Co.', -83.818, 35.046, '1,893', '2 hr 10', '25 min', 'A small courthouse square close to the north shore of Lake Chatuge.', 'r'],
  ['Brasstown', 'NC', 'Clay Co.', -83.96, 35.03, '1,640', '2 hr 5', '15 min', 'Farmland, river bottoms and the John C. Campbell Folk School.', 'l'],
  ['Blairsville', 'GA', 'Union Co.', -83.958, 34.876, '1,926', '1 hr 55', '30 min', 'Union County seat, with Vogel State Park and Lake Nottely nearby.', 'r'],
  ['Young Harris', 'GA', 'Towns Co.', -83.85, 34.93, '1,926', '2 hr', '30 min', 'A college town below Brasstown Bald, the highest point in Georgia.', 'r'],
  ['Hiawassee', 'GA', 'Towns Co.', -83.76, 34.95, '1,962', '2 hr', '35 min', 'The Georgia shore of Lake Chatuge, with marinas and the mountain fairgrounds.', 'r'],
  ['Blue Ridge', 'GA', 'Fannin Co.', -84.32, 34.86, '1,751', '1 hr 40', '45 min', 'The scenic railway, Blue Ridge Lake, Toccoa River trout, and a busy cabin-rental market.', 'r'],
  ['McCaysville', 'GA', 'Fannin Co.', -84.37, 34.975, '1,500', '1 hr 50', '35 min', 'Twin town to Copperhill. A line painted downtown marks the state line.', 'l'],
  ['Ellijay', 'GA', 'Gilmer Co.', -84.48, 34.69, '1,283', '1 hr 25', '70 min', 'Apple orchards and wineries, and the shortest drive to Atlanta of any town here.', 'r'],
  ['Copperhill', 'TN', 'Polk Co.', -84.37, 35.012, '1,450', '1 hr 55', '30 min', 'A Copper Basin river town where the Toccoa becomes the Ocoee.', 'l'],
  ['Ducktown', 'TN', 'Polk Co.', -84.39, 35.035, '1,750', '2 hr 5', '35 min', 'Copper-mining history and quiet streets, minutes from Ocoee whitewater.', 'l'],
  ['Benton', 'TN', 'Polk Co.', -84.65, 35.17, '760', '2 hr', '60 min', 'The gateway to the Ocoee River and the Cherokee National Forest.', 'r'],
  ['Tellico Plains', 'TN', 'Monroe Co.', -84.3, 35.36, '880', '2 hr 40', '75 min', 'The western end of the Cherohala Skyway.', 'r'],
  ['Robbinsville', 'NC', 'Graham Co.', -83.807, 35.322, '2,150', '2 hr 50', '45 min', 'Graham County seat beside Lake Santeetlah and the Joyce Kilmer forest.', 'r'],
  ['Marble', 'NC', 'Cherokee Co.', -83.93, 35.175, '1,640', '2 hr 15', '12 min', 'A quiet valley community between Murphy and Andrews, with room to spread out.', 'l'],
];

export const TOWNS: Town[] = RAW.map(([name, st, county, lon, lat, elev, atl, fm, note, side]) => ({
  name, st, county, lon, lat, elev, atl, fm, note, side,
  coord: `${lat.toFixed(2)}°N · ${Math.abs(lon).toFixed(2)}°W`,
  slug: name.toLowerCase().replace(/\s+/g, '-'),
}));

/** URL-friendly area id for a county, e.g. cherokee-nc. */
export const areaKey = (county: string, st: string) => county.replace(/ Co\.?$/, '').toLowerCase().replace(/[^a-z]+/g, '-') + '-' + st.toLowerCase();

export const ST_NAME: Record<StateKey, string> = { NC: 'North Carolina', GA: 'Georgia', TN: 'Tennessee' };
export const FIPS: Record<StateKey, string> = { NC: '37', GA: '13', TN: '47' };

export const RATES = [
  { k: 'NC' as StateKey, co: 'CHEROKEE COUNTY', pr: 0.0046, ir: 0.0399, bg: '#3E6A3F' },
  { k: 'GA' as StateKey, co: 'FANNIN COUNTY', pr: 0.0062, ir: 0.0519, bg: '#8A5A35' },
  { k: 'TN' as StateKey, co: 'POLK COUNTY', pr: 0.0052, ir: 0, bg: '#2A3A22' },
];

/** "What's here" Card callouts. x/y = marker on the building, bx/by = card origin, in the 1280×1300 scene. */
export const SPOTS = [
  { x: 800, y: 262, bx: 956, by: 150, side: 'r', label: 'VIEWS, PRIVACY & ELEVATION', title: 'Luxury mountain homes', desc: 'Ridgetop estates with long-range views over the Nantahala and the Valley River.', link: 'Buy luxury mountain homes', href: '#listings-all' },
  { x: 212, y: 548, bx: 300, by: 326, side: 'r', label: 'HOMESITES, FARMS & HUNTING LAND', title: 'Land & acreage', desc: 'Well, perc and road access checked before you buy, from small lots to hundreds of acres.', link: 'Buy land & acreage', href: '#listings-land' },
  { x: 1066, y: 643, bx: 610, by: 540, side: 'l', label: 'GETAWAYS & INCOME PROPERTIES', title: 'Cabins & rentals', desc: 'Weekend cabins and short-term rentals, with county rules explained.', link: 'Buy cabins & rentals', href: '#listings-cabin' },
  { x: 640, y: 908, bx: 860, by: 1010, side: 'r', label: 'LAKES, RIVERS & CREEKS', title: 'Waterfront homes', desc: 'Hiwassee, Chatuge, Apalachia and Fontana: docks, drawdowns and TVA permits.', link: 'Buy lake & waterfront homes', href: '#listings-lake' },
] as const;

export const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
