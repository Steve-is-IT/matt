// Collects the listings Matt manages in the admin (content/listings/*.json)
// into one file the site bundles. Bad entries are skipped with a warning so a
// typo in the admin never takes the whole site down.
// Runs automatically before `npm run build` and `npm run dev`.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, basename } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const dir = join(root, 'content/listings');
const CATS = ['lake', 'land', 'cabin', 'home'];
const STATUS = ['active', 'pending', 'sold'];
const STATES = ['NC', 'GA', 'TN'];
const FEATURES = ['lakefront', 'lake-access', 'views', 'creek', 'river', 'barn', 'fiber', 'paved-road', 'str-ok', 'dock'];

const num = (v) => (v === '' || v == null ? undefined : Number.isFinite(+v) ? +v : undefined);
const str = (v) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);
const list = (v) => (Array.isArray(v) ? v : v ? [v] : []);

const out = [];
const problems = [];
for (const f of readdirSync(dir).filter((f) => f.endsWith('.json')).sort()) {
  const id = basename(f, '.json');
  let raw;
  try { raw = JSON.parse(readFileSync(join(dir, f), 'utf8')); } catch (e) { problems.push(`${f}: not valid JSON (${e.message})`); continue; }
  const l = {
    id,
    mlsId: str(raw.mlsId),
    sample: raw.sample === true,
    status: STATUS.includes(raw.status) ? raw.status : 'active',
    cat: raw.cat,
    tag: str(raw.tag) ?? '',
    price: num(raw.price),
    title: str(raw.title),
    address: str(raw.address),
    town: str(raw.town),
    county: str(raw.county) ?? '',
    state: STATES.includes(raw.state) ? raw.state : 'NC',
    zip: str(String(raw.zip ?? '')) ?? '',
    lake: str(raw.lake),
    beds: num(raw.beds),
    baths: num(raw.baths),
    sqft: num(raw.sqft),
    acres: num(raw.acres) ?? 0,
    features: list(raw.features).filter((x) => FEATURES.includes(x)),
    meta: list(raw.meta).map((x) => String(typeof x === 'object' && x ? Object.values(x)[0] : x).toUpperCase()).filter(Boolean),
    description: str(raw.description) ?? '',
    photos: list(raw.photos).map((x) => (typeof x === 'object' && x ? x.image ?? x.src ?? '' : String(x))).filter(Boolean),
    photoHint: str(raw.photoHint) ?? str(raw.title) ?? 'Listing photo',
    listingFirm: str(raw.listingFirm) ?? null,
    updated: str(raw.updated),
  };
  const missing = ['title', 'price', 'town'].filter((k) => l[k] == null);
  if (!CATS.includes(l.cat)) missing.push('type');
  if (missing.length) { problems.push(`${f}: skipped, missing ${missing.join(', ')}`); continue; }
  if (!l.tag) l.tag = l.cat === 'land' ? `${l.acres} ACRES` : l.cat.toUpperCase();
  for (const k of Object.keys(l)) if (l[k] === undefined) delete l[k];
  out.push(l);
}

mkdirSync(join(root, 'lib/generated'), { recursive: true });
writeFileSync(join(root, 'lib/generated/listings.json'), JSON.stringify(out, null, 1));

const featured = JSON.parse(readFileSync(join(root, 'content/featured.json'), 'utf8'));
const ids = new Set(out.map((l) => l.id));
for (const id of [featured.buyHeader, ...list(featured.homePage)].filter(Boolean)) {
  if (!ids.has(id)) problems.push(`featured.json: "${id}" is not a listing (the site will fall back to another one)`);
}
// Things to Do: content/places/*.json -> lib/generated/places.json
const PCATS = ['lakes', 'rivers', 'hiking', 'drives', 'towns', 'food', 'festivals', 'arts', 'golf', 'fishing', 'hunting', 'history', 'family', 'casinos', 'trains'];
const SEASONS = ['spring', 'summer', 'fall', 'winter'];
const places = [];
const pdir = join(root, 'content/places');
for (const f of readdirSync(pdir).filter((f) => f.endsWith('.json')).sort()) {
  const id = basename(f, '.json');
  let raw;
  try { raw = JSON.parse(readFileSync(join(pdir, f), 'utf8')); } catch (e) { problems.push(`places/${f}: not valid JSON (${e.message})`); continue; }
  const url = str(raw.url);
  const p = {
    id,
    name: str(raw.name),
    cats: list(raw.cats).filter((c) => PCATS.includes(c)),
    state: STATES.includes(raw.state) ? raw.state : undefined,
    county: (str(raw.county) ?? '').replace(/ Co(unty)?\.?$/i, ''),
    town: str(raw.town) ?? '',
    lat: num(raw.lat),
    lon: num(raw.lon),
    blurb: str(raw.blurb) ?? '',
    url: url && /^https?:\/\//.test(url) ? url : undefined,
    when: str(raw.when),
    season: list(raw.season).filter((s) => SEASONS.includes(s)),
    photo: str(typeof raw.photo === 'object' && raw.photo ? raw.photo.image : raw.photo),
    featured: raw.featured === true,
  };
  const missing = ['name', 'state', 'lat', 'lon'].filter((k) => p[k] == null);
  if (!p.cats.length) missing.push('category');
  if (!p.county) missing.push('county');
  if (p.lat != null && (p.lat < 34.3 || p.lat > 35.8 || p.lon > -83 || p.lon < -85)) missing.push('a location inside the area (check latitude and longitude)');
  if (missing.length) { problems.push(`places/${f}: skipped, missing ${missing.join(', ')}`); continue; }
  for (const k of Object.keys(p)) if (p[k] === undefined) delete p[k];
  places.push(p);
}
places.sort((a, b) => a.name.localeCompare(b.name));
writeFileSync(join(root, 'lib/generated/places.json'), JSON.stringify(places, null, 1));

for (const p of problems) console.warn('content warning:', p);
console.log(`content: ${out.length} listings, ${places.length} places`);
