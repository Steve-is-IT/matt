import { SPOTS } from '../lib/data';
import { MANUAL_LISTINGS, FEATURED_IDS } from '../lib/listings/content';
import { asset } from '../lib/asset';
import { PhotoSlot } from './Ph';

const CARD_W = 280;
/** Phones: each spot gets a square crop of the scene, ROW px wide, zoomed by ROW_Z. */
const ROW = 104;
const ROW_Z = 0.55;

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

      {/* Phones and tablets: one row per spot, each with a crop of the scene beside its text */}
      <div className="whats__mobile">
        <div className="whats__mintro">
          <span className="eyebrow eyebrow--orange">WHAT&rsquo;S HERE</span>
          <h2>From the ridgetops down to the water.</h2>
          <p>Long views, open land, cabins in the woods and four TVA lakes, all within an easy drive of Murphy.</p>
        </div>
        <ul className="whats__rows">
          {SPOTS.map((s) => (
            <li key={s.title}>
              <a href={s.href} className="wrow">
                <span className="wrow__img" aria-hidden="true">
                  <img src={asset('/whats-scene.svg')} alt="" loading="lazy" decoding="async" style={{ width: `${1280 * ROW_Z}px`, left: `${(ROW / 2 - s.x * ROW_Z).toFixed(1)}px`, top: `${(ROW / 2 - s.y * ROW_Z).toFixed(1)}px` }} />
                </span>
                <span className="wrow__text">
                  <span className="wrow__label">{s.label}</span>
                  <strong className="wrow__title">{s.title}</strong>
                  <span className="wrow__desc">{s.desc}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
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
