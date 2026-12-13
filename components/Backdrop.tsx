import { SITE } from '../lib/site';

/**
 * Fixed backdrop shown in the side gutters on screens wider than the 1280 page.
 * Chosen in the admin (Site settings > Background). The motion script only sets
 * one CSS variable (--f, scroll progress 0..1). It runs even with reduced motion turned on:
 * the drift only follows the visitor's own scrolling (it never moves by itself), and gating it
 * froze the map for anyone with "animation effects" off in Windows or macOS.
 */
const MOTION = `(function(){var b=document.getElementById('backdrop');if(!b)return;var q=0;function d(){q=0;var r=document.documentElement,m=r.scrollHeight-innerHeight;b.style.setProperty('--f',m>0?Math.min(1,scrollY/m).toFixed(4):'0')}addEventListener('scroll',function(){if(!q){q=1;requestAnimationFrame(d)}},{passive:true});addEventListener('resize',d);d()})();`;

export function Backdrop() {
  const kind = SITE.backdrop;
  return (
    <>
      <div id="backdrop" className={`backdrop backdrop--${kind}`} aria-hidden="true">
        {kind === 'topo' && (
          <div className="bd-map">
            <i className="bd-l" />
            <i className="bd-r" />
          </div>
        )}
        {kind === 'forest-parallax' && (
          <>
            <i className="bd-back" />
            <i className="bd-mid" />
            <i className="bd-front" />
          </>
        )}
      </div>
      {kind !== 'forest' && <script dangerouslySetInnerHTML={{ __html: MOTION }} />}
    </>
  );
}
