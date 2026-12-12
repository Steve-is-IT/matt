import { sceneSvgInner } from '../../lib/sceneSvg';

export const dynamic = 'force-static';

/** The "What's here" illustration as one cacheable file, shared by the desktop and phone layouts. */
export function GET() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 1300">${sceneSvgInner('s-')}</svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
