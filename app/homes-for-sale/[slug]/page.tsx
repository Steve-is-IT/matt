import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pageMeta, JsonLd, abs } from '../../../lib/seo';
import { PageNav } from '../../../components/PageNav';
import { Listings } from '../../../components/Listings';
import { Section, Faq, Closer } from '../../../components/Blocks';
import { AREAS_PAGES, areaBySlug, areaHref, nearby, countyFacts } from '../../../lib/areas';
import { CAT } from '../../../lib/places';
import { pct } from '../../../lib/compare';

export const dynamicParams = false;
export function generateStaticParams() {
  return AREAS_PAGES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = areaBySlug((await params).slug);
  if (!a) return {};
  return pageMeta({ title: a.title, description: a.description, path: areaHref(a) });
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const a = areaBySlug((await params).slug);
  if (!a) notFound();
  const { rate, str } = countyFacts(a);
  const near = nearby(a);
  const i = AREAS_PAGES.indexOf(a);
  const others = [1, 2, 3, 4].map((k) => AREAS_PAGES[(i + k) % AREAS_PAGES.length]);
  const place = a.kind === 'town' ? `${a.name}, NC` : `${a.name} (near ${a.town.name}, NC)`;

  const faq = [
    (a.name === 'Murphy' || a.name === 'Hayesville') && { q: 'Murphy or Hayesville: which one fits?', a: 'Choose Hayesville for Lake Chatuge, a smaller town and the lower county tax rate. Choose Murphy for Hiwassee Lake, the hospital, and being in the middle of the three states. They are about 25 minutes apart.' },
    rate != null && { q: `What is the property tax rate in ${a.county} County, NC?`, a: `About ${pct(rate)} of market value a year outside town limits, so roughly $${Math.round((rate * 400000) / 10) * 10} on a $400,000 home. Towns and fire districts add to that. The compare page has a calculator.` },
    { q: `How far is ${a.town.name} from Atlanta?`, a: `About ${a.town.atl} by car in normal traffic. Chattanooga, Asheville and Knoxville are each two to three hours.` },
    str && { q: `Can I rent out a home in ${a.county} County short-term?`, a: `${str.rules} Taxes on nightly stays: ${str.tax}. Matt checks the HOA and deed restrictions for the specific address before you offer.` },
  ].filter(Boolean) as { q: string; a: string }[];

  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
      { '@type': 'ListItem', position: 2, name: 'Homes for sale', item: abs('/buy/') },
      { '@type': 'ListItem', position: 3, name: a.h1, item: abs(areaHref(a)) },
    ],
  };
  const placeLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: a.h1,
    url: abs(areaHref(a)),
    description: a.description,
    about: { '@type': a.kind === 'lake' ? 'LakeBodyOfWater' : 'City', name: place, geo: { '@type': 'GeoCoordinates', latitude: a.lat, longitude: a.lon } },
    provider: { '@id': abs('/#agent') },
  };

  return (
    <main>
      <JsonLd data={crumbs} />
      <JsonLd data={placeLd} />
      <PageNav tone="dark" />

      <Listings browse titleAs="h1" initial={a.query} eyebrow={`${a.name.toUpperCase()} LISTINGS`} heading={a.kind === 'lake' ? `${a.name} homes and lots` : `Homes and land in ${a.name}`} />

      <Section id="facts" eyebrow="GOOD TO KNOW" title={`${a.kind === 'lake' ? a.name : a.name + ', NC'} at a glance.`}>
        <dl className="ruled">
          <div><dt>County</dt><dd>{a.county} County, North Carolina</dd></div>
          {a.kind === 'town' && <div><dt>Elevation</dt><dd>About {a.town.elev} ft</dd></div>}
          {a.kind === 'lake' && a.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd className="ruled__text">{v}</dd></div>)}
          {rate != null && <div><dt>Property tax</dt><dd>About {pct(rate)} of value a year <Link className="ruled__link" href="/compare/">Compare NC, GA &amp; TN taxes</Link></dd></div>}
          <div><dt>Drive to Atlanta</dt><dd>About {a.town.atl}</dd></div>
          {a.kind === 'town' && a.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd className="ruled__text">{v}</dd></div>)}
          {str && <div><dt>Short-term rentals</dt><dd>County registration and occupancy tax <Link className="ruled__link" href="/second-homes/">{a.county} County rental rules</Link></dd></div>}
        </dl>
      </Section>

      <Section id="nearby" eyebrow="CLOSE BY" title={`Things to do near ${a.name}.`}>
        <ul className="rows nearby">
          {near.map((p) => (
            <li key={p.id}>
              <div>
                <span className="picks__cat" style={{ color: 'var(--label)' }}>{CAT[p.cats[0]].label} · {p.mi < 1 ? 'in town' : `${Math.round(p.mi)} mi`}</span>
                <h3><Link href={`/things-to-do/#p-${p.id}`}>{p.name}</Link></h3>
                <p>{p.blurb}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="ix__more"><Link href="/things-to-do/">All things to do around Murphy, NC →</Link></p>
      </Section>

      <Section id="faq" eyebrow="QUESTIONS" title={`Buying in ${a.name}: quick answers`}>
        <Faq items={faq} />
      </Section>

      <Closer
        title={`Looking in ${a.name}?`}
        text={`Tell Matt your budget and what matters: water, acreage, a short drive to town. He'll send ${a.name} listings that fit, with a straight answer on the road, the water and the slope.`}
        source={`website-area-${a.slug}`}
        listen
        placeholder="Budget, acreage, lake or land, timing"
        topics={['Send me new listings that fit', 'Schedule a showing', 'Just a question']}
        links={others.map((o) => [o.kind === 'lake' ? `${o.name} homes for sale` : `${o.name}, NC homes for sale`, areaHref(o)] as [string, string])}
      />
    </main>
  );
}
