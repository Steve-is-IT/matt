import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd, JsonLd, abs } from '../../lib/seo';
import { PageHero } from '../../components/PageHero';
import { COPY, hero } from '../../lib/copy';
import { buildPlaceMap } from '../../lib/geo';
import { PLACES, CAT, SEASONS, AREAS, placeColor } from '../../lib/places';
import { ThingsExplorer, ThingsGroups } from '../../components/ThingsExplorer';
import { CtaBand } from '../../components/Blocks';
import { AlertSignup } from '../../components/AlertSignup';
import { asset } from '../../lib/asset';

export const metadata: Metadata = pageMeta({ title: 'Things to Do in Murphy, NC, North Georgia & East Tennessee', description: '52 things to do where NC, GA and TN meet: Hiwassee Lake and Lake Chatuge, Ocoee whitewater, waterfalls, the Cherohala Skyway, Blue Ridge Scenic Railway, festivals and small towns, on one map.', path: '/things-to-do/' });

export default function ThingsToDoPage() {
  const { geo, pts } = buildPlaceMap(PLACES);
  const picks = PLACES.filter((p) => p.featured).slice(0, 9);
  const states = new Set(PLACES.map((p) => p.state)).size;

  return (
    <main>
      <JsonLd data={breadcrumbLd('Things to Do', '/things-to-do/')} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Things to do around Murphy, NC, North Georgia and East Tennessee',
          url: abs('/things-to-do/'),
          numberOfItems: PLACES.length,
          itemListElement: PLACES.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'TouristAttraction',
              name: p.name,
              description: p.blurb,
              ...(p.url ? { url: p.url } : {}),
              geo: { '@type': 'GeoCoordinates', latitude: p.lat, longitude: p.lon },
              address: { '@type': 'PostalAddress', addressLocality: p.town, addressRegion: p.state, addressCountry: 'US' },
            },
          })),
        }}
      />
      <PageHero {...hero(COPY.thingsToDo)} aside={<ThingsGroups />}>
        <dl className="tstats">
          <div><dt>PLACES</dt><dd>{PLACES.length}</dd></div>
          <div><dt>COUNTIES</dt><dd>{AREAS.length}</dd></div>
          <div><dt>STATES</dt><dd>{states}</dd></div>
          <div><dt>LAKES</dt><dd>{PLACES.filter((p) => p.cats[0] === 'lakes').length}</dd></div>
        </dl>
      </PageHero>

      {picks.length > 0 && (
        <section className="sect sect--dark tpicks" id="picks" aria-labelledby="picks-h">
          <div className="sect__head">
            <span className="eyebrow eyebrow--orange">DON&rsquo;T MISS</span>
            <h2 id="picks-h">Matt&rsquo;s short list for your first year here.</h2>
          </div>
          <ol className="tpicks__grid">
            {picks.map((p, i) => (
              <li key={p.id} className="tpick">
                {p.photo && <div className="tpick__img"><img src={asset(p.photo)} alt={`${p.name}, ${p.town}, ${p.state}`} loading="lazy" /></div>}
                <span className="tpick__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="tpick__cat" style={{ color: placeColor(p) }}>{CAT[p.cats[0]].label.toUpperCase()}</span>
                <h3>{p.name}</h3>
                <p className="tpick__where">{p.town ? `${p.town}, ${p.state}` : p.state}</p>
                <p>{p.blurb}</p>
                <div className="tpick__links">
                  <a href={`#p-${p.id}`}>On the map<span className="sr-only">: {p.name}</span></a>
                  {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer">Official site<span className="sr-only"> for {p.name}</span> ↗</a>}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      <ThingsExplorer geo={geo} pts={pts} />

      <section className="sect sect--card" id="seasons" aria-labelledby="seasons-h">
        <div className="sect__head">
          <span className="eyebrow eyebrow--brown">A YEAR AT A GLANCE</span>
          <h2 id="seasons-h">Four real seasons, each with its own reasons to be here.</h2>
        </div>
        <div className="tseasons">
          {SEASONS.map((s) => {
            const items = PLACES.filter((p) => p.season.includes(s.key)).sort((a, b) => Number(!!b.when) - Number(!!a.when));
            return (
              <article key={s.key} className={`tseason tseason--${s.key}`}>
                <h3>{s.label}</h3>
                <p className="tseason__note">{s.note}</p>
                <ul>
                  {items.slice(0, 7).map((p) => (
                    <li key={p.id}>
                      <a href={`#p-${p.id}`}>{p.name}</a>
                      {p.when && <span>{p.when}</span>}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <p className="tseasons__foot">Festival dates move from year to year. Check the official site before you make the drive.</p>
      </section>

      <AlertSignup source="website-things-alerts" title="Like it here? Watch what comes up for sale." />
      <CtaBand
        title="Want to live closer to all of this?"
        text="Tell Matt what you like to do on a Saturday, and he will point you to the towns, lakes and roads that fit."
        primary={['Talk to Matt', '/contact/']}
        secondary={['Browse mountain homes for sale', '/buy/']}
      />
    </main>
  );
}
