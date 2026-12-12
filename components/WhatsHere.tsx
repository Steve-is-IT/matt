import { SPOTS } from '../lib/data';
import { MANUAL_LISTINGS, FEATURED_IDS } from '../lib/listings/content';
import { asset } from '../lib/asset';
import { PhotoSlot } from './Ph';

const CARD_W = 280;
/** Part of the 1280×1300 scene shown on phones: trims the empty sky and the edges so the houses read bigger. */
const VB = { x: 110, y: 90, w: 1060, h: 1060 };

/**
 * "What's here": illustrated ridge-to-lake scene with the approved Card callouts.
 * Desktop (≥1000px) scales the 1280×1300 stage with the viewport via container units;
 * smaller screens get the cropped scene and a list, per the mobile frame.
 */
export function WhatsHere() {
  const leaders = SPOTS.map((s) => {
    const ax = s.side === 'r' ? s.bx - 6 : s.bx + CARD_W + 6;
    const ay = s.by + 44;
    return { d: `M${s.x} ${s.y} V${ay} H${ax}`, ax, ay };
  });
  const first = MANUAL_LISTINGS.find((l) => l.id === FEATURED_IDS[0]) ?? MANUAL_LISTINGS[0];
  return (
    <section id="whats-here" className="whats" aria-labelledby="whats-h">
      {/* Desktop */}
      <div className="whats__stage">
        <img className="whats__art" src={asset('/whats-scene.svg')} alt="Illustration of a ridgetop home, a farm, cabins and a lake house near Murphy, NC" width={1280} height={1300} loading="lazy" decoding="async" />
        <div className="whats__intro">
          <span className="eyebrow eyebrow--orange">WHAT&rsquo;S HERE</span>
          <h2 id="whats-h">From the ridgetops down to the water.</h2>
          <p>Long views, open land, cabins in the woods and four TVA lakes, all within an easy drive of Murphy.</p>
        </div>
        <svg className="whats__art whats__leaders" viewBox="0 0 1280 1300" aria-hidden="true">
          {leaders.map((l, i) => (
            <g key={i}>
              <path d={l.d} stroke="#FBF8F2" strokeOpacity=".85" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
              <circle cx={l.ax} cy={l.ay} r="3.5" fill="#FBF8F2" />
            </g>
          ))}
        </svg>
        {SPOTS.map((s) => (
          <span key={s.title + '-m'} className="whats__marker" style={{ ['--x' as string]: s.x, ['--y' as string]: s.y }} aria-hidden="true" />
        ))}
        {SPOTS.map((s) => (
          <a key={s.title} href={s.href} className="callout" style={{ ['--x' as string]: s.bx, ['--y' as string]: s.by }}>
            <span className="callout__label">{s.label}</span>
            <span className="callout__title">{s.title}</span>
            <span className="callout__desc">{s.desc}</span>
            <span className="callout__foot">
              <span>{s.link}</span>
              <span className="callout__arrow" aria-hidden="true">→</span>
            </span>
          </a>
        ))}
      </div>

      {/* Phones and tablets: the whole scene with numbered pins, then the four callouts as swipeable cards */}
      <div className="whats__mobile">
        <div className="whats__mintro">
          <span className="eyebrow eyebrow--orange">WHAT&rsquo;S HERE</span>
          <h2>From the ridgetops down to the water.</h2>
          <p>Long views, open land, cabins in the woods and four TVA lakes, all within an easy drive of Murphy.</p>
        </div>
        <div className="whats__scene">
          <div className="whats__sceneart">
          <img
              src={asset('/whats-scene.svg')}
              alt=""
              loading="lazy"
              decoding="async"
              style={{ width: `${(1280 / VB.w) * 100}%`, left: `${(-VB.x / VB.w) * 100}%`, top: `${(-VB.y / VB.h) * 100}%` }}
            />
          {SPOTS.map((s, i) => (
            <a
              key={s.title + '-pin'}
              href={`#whats-card-${i + 1}`}
              className="whats__pin"
              aria-label={s.title}
              style={{ left: (((s.x - VB.x) / VB.w) * 100).toFixed(2) + '%', top: (((s.y - VB.y) / VB.h) * 100).toFixed(2) + '%' }}
            >
              {i + 1}
            </a>
          ))}
          </div>
        </div>
        <div className="whats__cards" role="list">
          {SPOTS.map((s, i) => (
            <a key={s.title} id={`whats-card-${i + 1}`} href={s.href} className="mcallout" role="listitem">
              <span className="mcallout__top"><span className="mcallout__n">{i + 1}</span><span className="mcallout__label">{s.label}</span></span>
              <span className="mcallout__title">{s.title}</span>
              <span className="mcallout__desc">{s.desc}</span>
              <span className="callout__foot mcallout__foot">
                <span>{s.link}</span>
                <span className="callout__arrow mcallout__arrow" aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>
        <p className="whats__swipe" aria-hidden="true">Swipe for more →</p>
        {first && (
          <div className="whats__list">
            <a href={`#listing-${first.id}`} className="mini-listing">
              <div className="mini-listing__img">{first.photos[0] ? <img src={asset(first.photos[0])} alt={`${first.title}, ${first.town}, ${first.state}`} loading="lazy" /> : <PhotoSlot label={first.photoHint} />}</div>
              <div className="mini-listing__body">
                <span className="mini-listing__price">${first.price.toLocaleString('en-US')}</span>
                <span className="mini-listing__title">{first.title}</span>
                <span className="mini-listing__loc">{[`${first.town}, ${first.state}`, first.beds && `${first.beds} bd`, first.baths && `${first.baths} ba`, !first.beds && `${first.acres} ac`].filter(Boolean).join(' · ')}</span>
              </div>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
