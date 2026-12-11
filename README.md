# Matt Nicholson Real Estate: home page

Next.js 15 (App Router, static export) build of the Claude Design handoff
"Home Page.dc.html". Approved "Card" callout style only.

## Run
    npm install
    npm run dev        # http://localhost:3000
    npm run build      # static site in out/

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

## Listings
`lib/listings/` is the data layer. `index.ts` picks the source: sample listings
(`sample.ts`, all marked SAMPLE on the page) until `SITE.idx.feedUrl` is set, then
the Lofty IDX provider (map Lofty's fields in `fromLofty`). Search, filters, sort,
"show more", detail pop-ups (`#listing-<id>` links) and "Ask Matt about this" all
work against either source. Hero search, quick chips, Town Finder and the
"What's here" cards all drive the same search.

## Where things live
- `lib/site.ts`: phones, license #, office address, listing firm, tax-rate date,
  Lofty IDX feed / search page URLs and the lead webhook. Anything left `null` shows on the page
  as a highlighted [PLACEHOLDER].
- `lib/data.ts`: towns, sample listings, tax rates, "What's here" callouts.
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
