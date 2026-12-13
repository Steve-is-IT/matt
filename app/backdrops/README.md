# Alternate gutter backdrops

Candidates for the fixed backdrop shown outside the 1280 frame on wide screens.
Pick one in the admin: Site settings > Background (content/settings.json `backdrop`: topo, forest or forest-parallax). Rendering is in components/Backdrop.tsx; `app/forest.svg` is the forest option.

- `topo-corner.svg`: real terrain (AWS Terrain Tiles, 250 ft contours) and real state lines (us-atlas). Made by `python3 scripts/topo/fetch-elevation.py` then `node scripts/topo/contours.mjs 250 60 6`, run from scripts/topo/
- `dusk-ridges.svg`, `misty-lake.svg`, `starry-night.svg`: made by `node scripts/backdrops.mjs`
- `par-*.svg`: the forest split into layers for a scroll parallax, made by `node scripts/forest-layers.mjs`
