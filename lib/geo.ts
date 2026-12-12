import 'server-only';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { geoMercator, geoPath } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import type { Topology, GeometryCollection } from 'topojson-specification';
import { TOWNS, FIPS, type StateKey } from './data';
import { topo } from './scene';

// Town Finder map, computed once at build time from us-atlas counties-10m.
export const MAP_W = 640, MAP_H = 560;
const FOCUS = ['37039', '37043', '37075', '37113', '37173', '37099'];
const LAKES: [string, number, number, 'l' | 'r'][] = [
  ['Hiwassee Lake', -84.13, 35.135, 'l'], ['Lake Chatuge', -83.79, 35.0, 'r'], ['Lake Nottely', -84.09, 34.92, 'r'],
  ['Apalachia Lake', -84.26, 35.18, 'l'], ['Blue Ridge Lake', -84.27, 34.87, 'l'], ['Lake Santeetlah', -83.87, 35.36, 'l'], ['Ocoee River', -84.5, 35.075, 'r'],
];

export type MapGeo = ReturnType<typeof buildMap>;
type Ext = [[number, number], [number, number]];
const HOME_EXT: Ext = [[-84.74, 34.64], [-83.46, 35.47]];

export function buildMap() {
  return makeMap(HOME_EXT).geo;
}

/** Things to Do map: a little wider than the home map so every place fits, plus each place's x/y on it. */
export function buildPlaceMap(places: { id: string; lon: number; lat: number }[]) {
  const { geo, proj } = makeMap([[-84.72, 34.58], [-83.52, 35.5]]);
  const r1 = (n: number) => +n.toFixed(1);
  const pts: { id: string; x: number; y: number }[] = [];
  for (const p of places) {
    let [x, y] = proj([p.lon, p.lat])!;
    // Nudge places that share a spot (a festival in its own town square) so both dots show.
    for (let k = 1; pts.some((q) => Math.hypot(q.x - x, q.y - y) < 9) && k < 12; k++) {
      const a = k * 2.4;
      x += Math.cos(a) * 9;
      y += Math.sin(a) * 9;
    }
    pts.push({ id: p.id, x: r1(Math.min(MAP_W - 8, Math.max(8, x))), y: r1(Math.min(MAP_H - 8, Math.max(8, y))) });
  }
  return { geo, pts };
}

function makeMap(ext: Ext) {
  const file = path.join(process.cwd(), 'node_modules/us-atlas/counties-10m.json');
  const us = JSON.parse(readFileSync(file, 'utf8')) as Topology<{ counties: GeometryCollection<{ name: string }>; states: GeometryCollection }>;
  const W = MAP_W, H = MAP_H;
  const proj = geoMercator().fitExtent([[0, 0], [W, H]], { type: 'MultiPoint', coordinates: ext });
  const gp = geoPath(proj).digits(1);
  const r1 = (n: number) => +n.toFixed(1);
  const ok = (id: string) => ['13', '37', '47', '45'].includes(id.slice(0, 2));
  const all = feature(us, us.objects.counties).features;
  const feats = all.filter((f) => ok(String(f.id))).filter((f) => {
    const b = gp.bounds(f);
    return b[1][0] > 0 && b[0][0] < W && b[1][1] > 0 && b[0][1] < H;
  });
  const fillOf = (id: string) => (FOCUS.includes(id) ? '#34482C' : id.startsWith('37') ? '#2A3823' : id.startsWith('13') ? '#232D1C' : '#20291A');
  const counties = feats.map((f) => {
    const id = String(f.id);
    return { d: gp(f) ?? '', fill: fillOf(id), key: id.slice(0, 2) + '-' + f.properties!.name };
  });
  const LBL = ['37-Macon', '47-Polk', '13-Union'];
  const labels = feats
    .filter((f) => LBL.includes(String(f.id).slice(0, 2) + '-' + f.properties!.name))
    .map((f) => { const c = gp.centroid(f); return { x: r1(c[0]), y: r1(c[1]), name: f.properties!.name.toUpperCase() + ' CO.' }; })
    .filter((l) => l.x > 40 && l.x < W - 40 && l.y > 30 && l.y < H - 40);
  // Only borders between counties that are on screen: a mesh of the whole country is ~50 KB of path data.
  const vis = new Set(feats.map((f) => String(f.id)));
  const both = (a: { id?: string | number }, b: { id?: string | number }) => a !== b && vis.has(String(a.id)) && vis.has(String(b.id));
  const cmesh = gp(mesh(us, us.objects.counties, (a, b) => both(a, b) && String(a.id).slice(0, 2) === String(b.id).slice(0, 2))) ?? '';
  const smesh = gp(mesh(us, us.objects.counties, (a, b) => both(a, b) && String(a.id).slice(0, 2) !== String(b.id).slice(0, 2))) ?? '';
  const m = proj([-84.034, 35.087])!;
  const rpx = (mi: number) => Math.abs(proj([-84.034, 35.087 + mi / 69])![1] - m[1]);
  const rings = [15, 30].map((mi) => ({ cx: r1(m[0]), cy: r1(m[1]), r: r1(rpx(mi)), lx: r1(m[0] - rpx(mi) * 0.707), ly: r1(m[1] - rpx(mi) * 0.707), label: mi + ' MI' }));
  const s10 = rpx(10);
  const lakes = LAKES.map(([name, lon, lat, side]) => {
    const [x, y] = proj([lon, lat])!;
    return { name, wave: `M${r1(x - 9)} ${r1(y)}q2.25 -3 4.5 0t4.5 0t4.5 0t4.5 0M${r1(x - 7)} ${r1(y + 4)}q1.75 -2.4 3.5 0t3.5 0t3.5 0t3.5 0`, lx: r1(side === 'l' ? x - 13 : x + 13), ly: r1(y + 4), anchor: side === 'l' ? 'end' : 'start' };
  }).filter((k) => k.lx > 0 && k.lx < W);
  const sl = (name: string, lon: number, lat: number, fill: string, o: number, size: number) => { const [x, y] = proj([lon, lat])!; return { name, x: r1(x), y: r1(y), fill, o, size }; };
  const states = [sl('NORTH CAROLINA', -83.86, 35.44, '#F1EBDF', 0.9, 15), sl('TENNESSEE', -84.55, 35.42, '#D6C7A8', 0.55, 13), sl('GEORGIA', -84.0, 34.68, '#D6C7A8', 0.55, 13)];
  const towns = TOWNS.map((t) => { const [x, y] = proj([t.lon, t.lat])!; return { name: t.name, x: r1(x), y: r1(y) }; });
  const geo = {
    counties, labels, cmesh, smesh, rings, lakes, states, towns,
    scale: `M${r1(-s10)} -4V0H0V-4M${r1(-s10 / 2)} -2V0`,
    topo: topo(2.6, [[100, 100, 8, 18, 1.5], [540, 170, 9, 17, 1.3], [460, 470, 10, 20, 1.6], [120, 450, 7, 18, 1.2]]),
  };
  return { geo, proj };
}

export const countyKey = (st: StateKey, county: string) => FIPS[st] + '-' + county.replace(' Co.', '');
