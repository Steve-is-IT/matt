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
for (const id of [featured.buyHeader, featured.lakesHeader, ...list(featured.homePage)].filter(Boolean)) {
  if (!ids.has(id)) problems.push(`featured.json: "${id}" is not a listing (the site will fall back to another one)`);
}
for (const p of problems) console.warn('content warning:', p);
console.log(`content: ${out.length} listings`);
