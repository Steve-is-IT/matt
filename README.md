# Matt Nicholson Real Estate

Next.js 15 (App Router, static export) site for Matt Nicholson, The Poltrock Team at
RE/MAX Mountain Properties. Pages: home, Buy, Sell, Things to Do, About,
Contact, Privacy. Content editing: see [ADMIN.md](ADMIN.md).

## Run
    npm install
    npm run dev        # http://localhost:3000
    npm run build      # static site in out/

`npm run dev` and `npm run build` first run `scripts/build-content.mjs` (collects
`content/listings/*.json`) and `scripts/copy-admin.mjs` (copies the admin editor into
`public/admin/`).

## Deploy (GitHub Pages)
`.github/workflows/deploy-pages.yml` builds and publishes on every push to `main`.
One-time setup in the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
The site lives at **https://mattnicholson.homes/** (custom domain, set in Settings → Pages →
Custom domain, with Enforce HTTPS on). `public/CNAME` holds the domain; while it exists the
workflow builds with no base path. Without it the site falls back to
`https://steve-is-it.github.io/matt/` and builds with the `/matt` base path.
If the domain ever changes, update `public/CNAME`, `siteUrl` in `content/settings.json`
and `site_url`/`display_url` in `public/admin/config.yml`.

## Admin
`admin/config.yml` (Matt's panel, /admin/) and `admin/owner.yml` (extra owner collections,
/admin/owner/) are turned into `public/admin/**/config.yml` by `scripts/build-admin.mjs`
at build time. Setting `cmsAuthUrl` in content/integrations.json switches both panels
to GitHub sign-in through a sveltia-cms-auth worker. The deploy workflow holds back
changes outside everyday content unless the repo owner started the run.

## Content (edited in the admin at `/admin/`)
- `content/listings/*.json`: listings entered by hand (file name = listing id). Sample
  listings have `"sample": true` and hide when "Show sample listings" is off.
- `content/places/*.json`: the Things to Do page (name, categories, town, county,
  state, lat/lon, blurb, official link, optional when/season/photo, `featured` for
  the Don't Miss list). Collected into `lib/generated/places.json` at build time;
  an entry missing its name, category, county, state or location is skipped.
- `content/featured.json`: featured home on Buy, up to three on the home page.
- `content/pages/*.json`: page headlines and intros, Matt's story and photos.
- `content/settings.json`: phones, email, license #, office details, sample switch.
- `content/integrations.json` (owner only): IDX fields, form key, lead webhook, admin
  sign-in service, site URL, launch switch.
- `content/posts/*.md`: blog articles (front matter + Markdown), built into
  `lib/generated/posts.json`; `draft: true` keeps one off the site.
- `content/compare.json`: /compare/ (NC vs GA vs TN) figures, drive times, sources.
- `content/rentals.json`: /second-homes/ short-term rental rules by county.
- `content/landmarks.json`: the home hero's rotating landmark card, with seasonal photos.
- `public/uploads/`: photos uploaded in the admin.
A listing missing its title, type, price or town is skipped with a build warning
instead of breaking the site.

## Listings
`lib/listings/` is the data layer. `index.ts` picks the source: the admin's listings
until the IDX feed URL is set (owner admin → Integrations), then the feed provider, which maps
RESO-style records in `lib/listings/reso.ts` and shows the admin's listings first.
`lib/idx.ts` builds "See every match on the MLS" links from the Lofty search page URL
(placeholders {q} {min} {max} {type} {beds} {acres}). `components/IdxWidget.tsx` lazy-loads
the Lofty Featured Listings widget code from content/integrations.json. Search, filters, sort,
"show more", detail pop-ups (`#listing-<id>` links) and "Ask Matt about this" all
work against either source. Hero search, quick chips, Town Finder and the
"What's here" cards all drive the same search.

## Where things live
- `lib/site.ts`: reads `content/settings.json` (IDX fields, form key, lead webhook).
- `lib/send.ts`: form delivery (Web3Forms and/or webhook); `components/Consent.tsx` the consent box. Anything left empty shows on the page as a highlighted
  [PLACEHOLDER].
- `lib/data.ts`: towns, "What's here" callouts. `lib/compare.ts`: reads content/compare.json.
- `lib/geo.ts`: Town Finder map, built at build time from us-atlas counties-10m
  (no runtime fetch).
- `lib/scene.ts`, `lib/sceneMarkup.ts`: hero ridges and the ridge-to-lake
  illustration, rendered to static SVG at build time.
- `components/`: one file per section. `app/globals.css`: all styles and tokens.

## Still to fill in
See LAUNCH.md for the full go-live list.

## Compliance notes
The firm bar (firm name + firm phone) must stay on every page. The firm name
must be the same size or larger than Matt's name. Keep "Listing courtesy of"
on every IDX listing, and the TCPA consent line under every form.

## Search engines (SEO)
`lib/seo.tsx` holds page titles and descriptions, canonical URLs, social cards
(`public/og.jpg`) and structured data: the agent and brokerage on every page,
breadcrumbs, FAQs and the Things to Do list. `app/sitemap.ts` and `app/robots.ts`
build `sitemap.xml` and `robots.txt`.

**Launch switch:** in `content/integrations.json` (or the owner admin → Integrations), set
`siteUrl` to the live domain and turn on `allowSearchEngines`. Until then every page
is `noindex` and robots.txt blocks crawlers. After launch, submit
`<siteUrl>/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
