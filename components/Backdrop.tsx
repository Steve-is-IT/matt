import { SITE } from '../lib/site';

/**
 * Fixed backdrop shown in the side gutters on screens wider than the 1280 page.
 * Chosen in the admin (Site settings > Background). The motion script only sets
 * one CSS variable (--f, scroll progress 0..1) and is skipped for reduced motion.
 */
const MOTION = `(function(){var b=document.getElementById('backdrop');if(!b||matchMedia('(prefers-reduced-motion: reduce)').matches)return;var q=0;function d(){q=0;var r=document.documentElement,m=r.scrollHeight-innerHeight;b.style.setProperty('--f',m>0?Math.min(1,scrollY/m).toFixed(4):'0')}addEventListener('scroll',function(){if(!q){q=1;requestAnimationFrame(d)}},{passive:true});addEventListener('resize',d);d()})();`;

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
