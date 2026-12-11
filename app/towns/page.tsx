import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMap } from '../../lib/geo';
import { TOWNS, ST_NAME, type StateKey } from '../../lib/data';
import { PageHero } from '../../components/PageHero';
import { TownFinder } from '../../components/TownFinder';
import { Listings } from '../../components/Listings';
import { Section } from '../../components/Blocks';

export const metadata: Metadata = { title: 'Town guides' };

const ORDER: StateKey[] = ['NC', 'GA', 'TN'];

export default function TownsPage() {
  const geo = buildMap();
  return (
    <main>
      <PageHero
        eyebrow="TOWN GUIDES"
        title="Sixteen towns, three states, one corner of the mountains."
        lede="Murphy sits where North Carolina, Georgia and Tennessee meet. Every town here is within about an hour of the others, but each one feels different."
      />
      <TownFinder geo={geo} />
      {ORDER.map((st) => (
        <Section key={st} id={`towns-${st.toLowerCase()}`} tone={st === 'NC' ? 'cream' : 'card'} eyebrow={st === 'NC' ? 'WHERE MATT WORKS' : 'REFERRAL PARTNERS'} title={ST_NAME[st]}>
          <div className="towncards">
            {TOWNS.filter((t) => t.st === st).map((t) => (
              <Link key={t.slug} href={`/towns/${t.slug}/`} className="towncard">
                <span className="towncard__meta">{t.county.toUpperCase()} · {t.elev} FT</span>
                <h3>{t.name}</h3>
                <p>{t.note}</p>
                <span className="towncard__go">Town guide →</span>
              </Link>
            ))}
          </div>
        </Section>
      ))}
      <Listings />
    </main>
  );
}
