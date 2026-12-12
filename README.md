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
The site then lives at `https://steve-is-it.github.io/matt/`.

### Custom domain (once one is chosen)
1. Settings → Pages → Custom domain: enter it (e.g. `www.yourdomain.com`) and turn on Enforce HTTPS.
2. At the registrar: a `CNAME` record `www → steve-is-it.github.io`, plus the four GitHub Pages
   `A` records on the bare domain (see GitHub's "Managing a custom domain" docs).
3. Optional: rename `public/CNAME.example` to `public/CNAME` with the domain inside.
The workflow picks up the new base path by itself.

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
- `public/uploads/`: photos uploaded in the admin.
A listing missing its title, type, price or town is skipped with a build warning
instead of breaking the site.

## Listings
`lib/listings/` is the data layer. `index.ts` picks the source: the admin's listings
until `SITE.idx.feedUrl` is set, then the Lofty IDX provider (map Lofty's fields in
`fromLofty`), which shows the admin's listings first and IDX results after. Search, filters, sort,
"show more", detail pop-ups (`#listing-<id>` links) and "Ask Matt about this" all
work against either source. Hero search, quick chips, Town Finder and the
"What's here" cards all drive the same search.

## Where things live
- `lib/site.ts`: reads `content/settings.json`; also holds the Lofty IDX feed / search
  page URLs and the lead webhook. Anything left empty shows on the page as a highlighted
  [PLACEHOLDER].
- `lib/data.ts`: towns, tax rates, "What's here" callouts.
- `lib/geo.ts`: Town Finder map, built at build time from us-atlas counties-10m
  (no runtime fetch).
- `lib/scene.ts`, `lib/sceneMarkup.ts`: hero ridges and the ridge-to-lake
  illustration, rendered to static SVG at build time.
- `components/`: one file per section. `app/globals.css`: all styles and tokens.

## Still to fill in
[FIRM PHONE], [AGENT PHONE], [LICENSE #], [OFFICE ADDRESS], [LISTING FIRM],
[DATE] (tax disclaimer), official RE/MAX / Equal Housing / REALTOR® logo files,
photos (hero is illustrated; Matt's portrait, listings, one per town),
real listings via Lofty IDX (`SITE.idx`), verified tax rates, lead webhook (`SITE.leadEndpoint`).

## Compliance notes
The firm bar (firm name + firm phone) must stay on every page. The firm name
must be the same size or larger than Matt's name. Keep "Listing courtesy of"
on every IDX listing, and the TCPA consent line under every form.

## Search engines (SEO)
`lib/seo.tsx` holds page titles and descriptions, canonical URLs, social cards
(`public/og.jpg`) and structured data: the agent and brokerage on every page,
breadcrumbs, FAQs and the Things to Do list. `app/sitemap.ts` and `app/robots.ts`
build `sitemap.xml` and `robots.txt`.

**Launch switch:** in `content/settings.json` (or the admin, Site settings), set
`siteUrl` to the live domain and turn on `allowSearchEngines`. Until then every page
is `noindex` and robots.txt blocks crawlers. After launch, submit
`<siteUrl>/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
