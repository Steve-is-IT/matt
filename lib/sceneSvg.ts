import { SCENE } from './scene';
import { sceneMarkup } from './sceneMarkup';

const paths = (l: { d: string; fill: string }[]) => l.map((p) => `<path d="${p.d}" fill="${p.fill}"></path>`).join('');

/** Full inner markup of the 1280×1300 "What's here" scene. `prefix` keeps gradient ids unique per instance. */
export function sceneSvgInner(prefix: string) {
  const S = SCENE;
  const R: Record<string, string> = {
    scene1: paths(S.scene1), scene2: paths(S.scene2), scene3: paths(S.scene3), scene4: paths(S.scene4), scene5: paths(S.scene5),
    hillStripes: S.hillStripes.map((s) => `<path d="${s.d}" stroke="${s.c}" stroke-width="9" fill="none" opacity=".55"></path>`).join(''),
    bales: S.bales.map((b) => `<g><circle cx="${b.x}" cy="${b.y}" r="9" fill="#C9A66B"></circle><circle cx="${b.x}" cy="${b.y}" r="4.5" fill="none" stroke="#A88850" stroke-width="1.4"></circle></g>`).join(''),
    ripples: S.ripples.map((r) => `<path d="${r.d}" stroke="${r.c}" stroke-width="2" stroke-linecap="round" opacity="${r.o}"></path>`).join(''),
  };
  return sceneMarkup(S, R, prefix);
}
