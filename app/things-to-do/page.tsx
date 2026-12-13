import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd, JsonLd, abs } from '../../lib/seo';
import { PageNav } from '../../components/PageNav';
import { COPY } from '../../lib/copy';
import { buildPlaceMap } from '../../lib/geo';
import { PLACES, CAT, SEASONS, placeColor } from '../../lib/places';
import { ThingsExplorer, ThingsGroups } from '../../components/ThingsExplorer';
import { Section, Closer } from '../../components/Blocks';

export const metadata: Metadata = pageMeta({ title: 'Things to Do in Murphy, NC, North Georgia & East Tennessee', description: '52 things to do where NC, GA and TN meet: Hiwassee Lake and Lake Chatuge, Ocoee whitewater, waterfalls, the Cherohala Skyway, Blue Ridge Scenic Railway, festivals and small towns, on one map.', path: '/things-to-do/' });

export default function ThingsToDoPage() {
  const { geo, pts } = buildPlaceMap(PLACES);
  const picks = PLACES.filter((p) => p.featured).slice(0, 10);

  return (
    <main className="ttdpage">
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
      <PageNav />
      <section className="ix ix--top tstart-sec" id="start" aria-labelledby="start-h">
        <div className="tstart">
          <div className="ix__head">
            <span className="ix__eyebrow">{COPY.thingsToDo.eyebrow}</span>
            <h1 id="start-h">{COPY.thingsToDo.title}</h1>
            <p className="ix__intro">{COPY.thingsToDo.lede}</p>
          </div>
          <ThingsGroups />
        </div>
      </section>

      <ThingsExplorer geo={geo} pts={pts} />

      {picks.length > 0 && (
        <Section id="picks" eyebrow="DON’T MISS" title="Matt's top ten list for your first year here.">
          <ol className="rows rows--num rows--2 picks">
            {picks.map((p, i) => (
              <li key={p.id}>
                <span className="rows__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <span className="picks__cat" style={{ color: placeColor(p) }}>{CAT[p.cats[0]].label} · {p.town ? `${p.town}, ${p.state}` : p.state}</span>
                  <h3>{p.name}</h3>
                  <p>{p.blurb}</p>
                  <span className="picks__links">
                    <a href={`#p-${p.id}`}>On the map<span className="sr-only">: {p.name}</span></a>
                    {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer">Official site<span className="sr-only"> for {p.name}</span> ↗</a>}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </Section>
      )}

      <Section id="seasons" wide eyebrow="A YEAR AT A GLANCE" title="Four real seasons, each with its own reasons to be here." intro="Festival dates move from year to year. Check the official site before you make the drive.">
        <div className="tseasons">
          {SEASONS.map((s) => {
            const items = PLACES.filter((p) => p.season.includes(s.key)).sort((a, b) => Number(!!b.when) - Number(!!a.when));
            return (
              <article key={s.key} className={`tseason tseason--${s.key}`}>
                <h3>{s.label}</h3>
                <p className="tseason__note">{s.note}</p>
                <ul>
                  {items.slice(0, 6).map((p) => (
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
      </Section>

      <Closer
        title="Want to live closer to all of this?"
        text="Tell Matt what you like to do on a Saturday, and he'll point you to the towns, lakes and roads that fit."
        source="website-things-to-do"
        placeholder="Lake, trails, small town, close to Atlanta…"
        topics={['Help me pick a town', 'Send me new listings that fit', 'Just a question']}
        links={[['Lake homes and cabins for sale', '/buy/'], ['Compare NC, GA & TN taxes', '/compare/'], ['Second homes & short-term rental rules', '/second-homes/']]}
      />
    </main>
  );
}
