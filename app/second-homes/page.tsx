import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd, JsonLd } from '../../lib/seo';
import { PageHero } from '../../components/PageHero';
import { Section, Rows, Closer } from '../../components/Blocks';
import { STATE_BG } from '../../lib/compare';
import { ST_NAME } from '../../lib/data';
import data from '../../content/rentals.json';

export const metadata: Metadata = pageMeta({
  title: 'Short-Term Rental Rules by County: WNC, North GA & East TN',
  description:
    'Buying a cabin or lake house to rent near Murphy, NC? Short-term rental taxes and rules for Cherokee, Clay and Graham (NC), Fannin, Union, Towns and Gilmer (GA), and Polk and Monroe (TN).',
  path: '/second-homes/',
});

const STATES = ['NC', 'GA', 'TN'] as const;

export default function SecondHomesPage() {
  return (
    <main>
      <JsonLd data={breadcrumbLd('Second homes & rentals', '/second-homes/')} />
      <PageHero eyebrow={data.eyebrow} title={data.title} lede={data.lede} actions={[['See the county rules', '#counties'], ['Ask about a property', '#contact']]} />

      <Section id="basics" eyebrow="BEFORE YOU BUY" title="Four things every rental buyer should check.">
        <Rows numbered cols={2} items={data.basics} />
      </Section>

      <Section id="counties" wide eyebrow={`RULES BY COUNTY · CHECKED ${data.checked.toUpperCase()}`} title="Short-term rental taxes and rules, county by county." intro={data.note}>
        {STATES.map((st) => {
          const list = data.counties.filter((c) => c.state === st);
          if (!list.length) return null;
          return (
            <div key={st} className="strt" id={st.toLowerCase()}>
              <h3 className="strt__st"><i style={{ background: STATE_BG[st] }}>{st}</i>{ST_NAME[st]}{st !== 'NC' && <small>Through a trusted referral partner</small>}</h3>
              <div className="strt__rows">
                {list.map((c) => (
                  <div key={c.name} className="strt__row">
                    <h4>{c.name}</h4>
                    <div><span>Taxes on nightly stays</span><p>{c.tax}</p></div>
                    <div><span>Rules</span><p>{c.rules}</p></div>
                    <a href={c.url} target="_blank" rel="noopener">{c.source} ↗</a>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </Section>

      <Closer
        title="Run the numbers on a rental?"
        text="Matt pulls the restrictions on a specific property and puts you in touch with local managers. In Georgia and Tennessee he connects you with a trusted local agent."
        source="website-second-homes"
        placeholder="The property, or what you're hoping to rent"
        topics={['Check a property’s rental rules', 'Send me cabins and lake homes that can rent', 'Just a question']}
        links={[['Cabins and lake homes for sale', '/buy/'], ['Compare NC, GA & TN property taxes', '/compare/'], ['Things to do near Murphy, NC', '/things-to-do/']]}
      />
    </main>
  );
}
