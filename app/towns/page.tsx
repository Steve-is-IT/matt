import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMap } from '../../lib/geo';
import { TOWNS, ST_NAME, type StateKey } from '../../lib/data';
import { PageHero } from '../../components/PageHero';
import { TownFinder } from '../../components/TownFinder';
import { Listings } from '../../components/Listings';
import { Section, Faq, CtaBand, JumpNav } from '../../components/Blocks';
import { TownMatch } from '../../components/TownMatch';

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
        aside={<TownMatch />}
      >
        <JumpNav items={[['Map', 'towns'], ['North Carolina', 'towns-nc'], ['Georgia', 'towns-ga'], ['Tennessee', 'towns-tn'], ['Listings', 'listings'], ['FAQ', 'faq']]} />
      </PageHero>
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
      <Section id="faq" eyebrow="QUESTIONS" title="Choosing a town">
        <Faq
          items={[
            { q: 'Which towns are closest to Atlanta?', a: 'Ellijay and Blue Ridge are the shortest drives, then Blairsville and the Copper Basin towns. Murphy is about two hours from north Atlanta, depending on traffic.' },
            { q: 'Where is the hospital and big shopping?', a: 'Murphy has the county hospital and the most shopping on the NC side. Blairsville, Blue Ridge and Ellijay cover North Georgia.' },
            { q: 'What is winter like?', a: 'Mostly mild in the valleys, with a few snow and ice days each year. Steep, shaded and unpaved roads are where winter matters, so check the road before you buy up high.' },
            { q: 'Can Matt help me in Georgia or Tennessee?', a: 'Matt is licensed in North Carolina. For Georgia and Tennessee he connects you with a trusted local agent and stays in touch through the search.' },
          ]}
        />
      </Section>
      <CtaBand title="Not sure where to start?" text="Tell Matt how you want to live, and he will suggest two or three towns worth a drive." primary={['Contact Matt', '/contact/']} secondary={['Buying guide', '/buy/']} />
    </main>
  );
}
