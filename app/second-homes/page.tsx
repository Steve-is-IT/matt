import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd, JsonLd } from '../../lib/seo';
import { PageHero } from '../../components/PageHero';
import { Section, CtaBand, JumpNav } from '../../components/Blocks';
import { AlertSignup } from '../../components/AlertSignup';
import { STATE_BG } from '../../lib/compare';
import { ST_NAME } from '../../lib/data';
import data from '../../content/rentals.json';

export const metadata: Metadata = pageMeta({
  title: 'Second Homes & Short-Term Rentals: County Rules in WNC, North GA & East TN',
  description:
    'Buying a cabin or lake house to rent near Murphy, NC? Short-term rental taxes and rules for Cherokee, Clay and Graham (NC), Fannin, Union, Towns and Gilmer (GA), and Polk and Monroe (TN).',
  path: '/second-homes/',
});

const STATES = ['NC', 'GA', 'TN'] as const;

export default function SecondHomesPage() {
  return (
    <main>
      <JsonLd data={breadcrumbLd('Second homes & rentals', '/second-homes/')} />
      <PageHero eyebrow={data.eyebrow} title={data.title} lede={data.lede}>
        <JumpNav items={[['Before you buy', 'basics'], ['North Carolina', 'nc'], ['Georgia', 'ga'], ['Tennessee', 'tn']]} />
      </PageHero>

      <Section id="basics" eyebrow="BEFORE YOU BUY" title="Four things every rental buyer should check">
        <div className="cards cards--4">
          {data.basics.map((b, i) => (
            <article key={b.title} className="card">
              <span className="card__label">{String(i + 1).padStart(2, '0')}</span>
              <h3>{b.title}</h3>
              <p>{b.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <section className="sect sect--card str" aria-label="Rules by county">
        <p className="str__note"><b>Check with the county.</b> {data.note} Figures checked {data.checked}.</p>
        {STATES.map((st) => {
          const list = data.counties.filter((c) => c.state === st);
          return (
            <div key={st} className="str__state" id={st.toLowerCase()}>
              <h2><i style={{ background: STATE_BG[st] }}>{st}</i>{ST_NAME[st]}{st !== 'NC' && <small>Served through a trusted referral partner</small>}</h2>
              <div className="str__grid">
                {list.map((c) => (
                  <article key={c.name} className="str__card">
                    <h3>{c.name}</h3>
                    <dl>
                      <dt>TAXES ON NIGHTLY STAYS</dt><dd>{c.tax}</dd>
                      <dt>RULES</dt><dd>{c.rules}</dd>
                    </dl>
                    <a href={c.url} target="_blank" rel="noopener">{c.source} ↗</a>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      <AlertSignup source="website-rentals-alerts" title="Watch for cabins and lake houses that can rent." text="Get new cabins, lake homes and mountain homes by email as they list." />
      <CtaBand
        title="Run the numbers on a rental?"
        text="Matt can pull the restrictions on a specific property and put you in touch with local managers. In Georgia and Tennessee he connects you with a trusted local agent."
        primary={['Ask Matt about a rental property', '/contact/?msg=I%27m%20looking%20for%20a%20second%20home%20or%20rental%20property.']}
        secondary={['Buy cabins & rentals', '/buy/']}
      />
    </main>
  );
}
