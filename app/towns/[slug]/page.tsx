import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TOWNS, ST_NAME } from '../../../lib/data';
import { GUIDES, REFERRAL } from '../../../lib/townGuides';
import { PageHero } from '../../../components/PageHero';
import { Listings } from '../../../components/Listings';
import { Section, Cards, CtaBand, Note } from '../../../components/Blocks';
import { PhotoSlot } from '../../../components/Ph';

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
      <PageHero eyebrow={`${town.county.toUpperCase()} · ${ST_NAME[town.st].toUpperCase()}`} title={`${town.name}, ${town.st}`} lede={g.intro}>
        <dl className="townstats">
          <div><dt>ELEVATION</dt><dd>{town.elev} ft</dd></div>
          <div><dt>TO ATLANTA</dt><dd>{town.atl}</dd></div>
          <div><dt>TO MURPHY</dt><dd>{town.fm === '—' ? 'You’re here' : town.fm}</dd></div>
        </dl>
      </PageHero>

      {!nc && (
        <div className="referral" role="note">
          <span className="eyebrow eyebrow--orange">{ST_NAME[town.st].toUpperCase()} REFERRAL</span>
          <p>{REFERRAL[town.st as 'GA' | 'TN']}</p>
          <Link className="btn btn--orange" href="/contact/">Ask Matt for an introduction</Link>
        </div>
      )}

      <Section eyebrow="WHAT'S HERE" title={`Getting to know ${town.name}`}>
        <div className="townphoto"><PhotoSlot label={`${town.name}: downtown, the water, or the view from a nearby ridge`} /></div>
        <Cards items={g.highlights} />
      </Section>

      <Section tone="card" eyebrow="LIVING HERE" title="Homes and land">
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
