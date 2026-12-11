import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TOWNS, ST_NAME } from '../../../lib/data';
import { GUIDES, REFERRAL } from '../../../lib/townGuides';
import { PageHero } from '../../../components/PageHero';
import { Listings } from '../../../components/Listings';
import { Section, Cards, CtaBand, Note } from '../../../components/Blocks';
import { PhotoSlot } from '../../../components/Ph';
import { LeadForm } from '../../../components/LeadForm';
import { NAME_FIELDS } from '../../../lib/leadFields';

export const dynamicParams = false;
export function generateStaticParams() {
  return TOWNS.map((t) => ({ slug: t.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const t = TOWNS.find((x) => x.slug === slug);
  return { title: t ? `${t.name}, ${t.st} town guide` : 'Town guide' };
}

export default async function TownPage({ params }: Params) {
  const { slug } = await params;
  const town = TOWNS.find((t) => t.slug === slug);
  const g = GUIDES[slug];
  if (!town || !g) notFound();
  const nc = town.st === 'NC';
  const nearby = TOWNS.filter((t) => t.slug !== slug)
    .map((t) => ({ t, d: Math.hypot(t.lon - town.lon, t.lat - town.lat) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 4)
    .map(({ t }) => t);

  return (
    <main>
      <PageHero
        eyebrow={`${town.county.toUpperCase()} · ${ST_NAME[town.st].toUpperCase()}`}
        title={`${town.name}, ${town.st}`}
        lede={g.intro}
        aside={
          nc ? (
            <LeadForm
              heading={`New listings in ${town.name}`}
              text="Get homes and land here by email as soon as they hit the market."
              source={`website-town-${slug}`}
              submit="Start my alerts"
              fields={[...NAME_FIELDS, { name: 'type', label: 'Looking for', type: 'select', options: ['Anything', 'Home', 'Cabin', 'Lakefront', 'Land'] }]}
            />
          ) : (
            <LeadForm
              tone="dark"
              heading={`Looking in ${town.name}?`}
              text={REFERRAL[town.st as 'GA' | 'TN']}
              source={`website-town-${slug}`}
              submit="Ask for an introduction"
              done="Thanks. Matt will be in touch today with an introduction."
              fields={[...NAME_FIELDS, { name: 'message', label: 'What are you looking for?', type: 'textarea', rows: 2 }]}
            />
          )
        }
      >
        <dl className="townstats">
          <div><dt>ELEVATION</dt><dd>{town.elev} ft</dd></div>
          <div><dt>TO ATLANTA</dt><dd>{town.atl}</dd></div>
          <div><dt>TO MURPHY</dt><dd>{town.fm === '—' ? 'You’re here' : town.fm}</dd></div>
        </dl>
      </PageHero>


      <Section eyebrow="WHAT'S HERE" title={`Getting to know ${town.name}`}>
        <div className="townphoto"><PhotoSlot label={`${town.name}: downtown, the water, or the view from a nearby ridge`} /></div>
        <Cards items={g.highlights} />
      </Section>

      <Section tone="card" eyebrow="MARKET SNAPSHOT" title={`${town.name} real estate at a glance`} intro="Updated from MLS data once the listings feed is connected.">
        <dl className="facts facts--4">
          <div><dt>MEDIAN SALE PRICE</dt><dd><mark className="ph">[$—]</mark></dd></div>
          <div><dt>HOMES FOR SALE</dt><dd><mark className="ph">[#]</mark></dd></div>
          <div><dt>AVG. DAYS ON MARKET</dt><dd><mark className="ph">[#]</mark></dd></div>
          <div><dt>PRICE PER SQ FT</dt><dd><mark className="ph">[$—]</mark></dd></div>
        </dl>
      </Section>

      <Section eyebrow="LIVING HERE" title="Homes and land">
        <p className="sect__body">{g.livingHere}</p>
        <ul className="tags">{g.goodFor.map((x) => <li key={x}>{x}</li>)}</ul>
        <Note>Drive times are approximate. Matt can tell you what a given road is like in January.</Note>
      </Section>

      {nc ? (
        <Listings initial={{ town: town.name }} eyebrow={`IN ${town.name.toUpperCase()}`} heading={`For sale in ${town.name}`} />
      ) : null}

      <Section eyebrow="NEARBY" title="Towns next door">
        <div className="towncards">
          {nearby.map((t) => (
            <Link key={t.slug} href={`/towns/${t.slug}/`} className="towncard">
              <span className="towncard__meta">{t.st} · {t.county.toUpperCase()}</span>
              <h3>{t.name}</h3>
              <p>{t.note}</p>
              <span className="towncard__go">Town guide →</span>
            </Link>
          ))}
        </div>
      </Section>

      <CtaBand
        title={nc ? `Thinking about ${town.name}?` : `Curious about ${town.name}?`}
        text={nc ? 'Matt can send you what is for sale now and what just sold.' : 'Matt can introduce you to a local agent and answer questions about the area.'}
        primary={['Contact Matt', '/contact/']}
        secondary={['All towns', '/towns/']}
      />
    </main>
  );
}
