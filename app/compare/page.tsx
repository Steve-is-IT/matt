import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd, JsonLd } from '../../lib/seo';
import { PageHero } from '../../components/PageHero';
import { CompareStates } from '../../components/CompareStates';
import { Section, Closer } from '../../components/Blocks';
import { COMPARE, STATE_BG, pct } from '../../lib/compare';

export const metadata: Metadata = pageMeta({
  title: 'NC vs GA vs TN: Property Tax, Income Tax & Drive Times Near Murphy',
  description:
    'Compare North Carolina, Georgia and Tennessee near Murphy, NC: property tax by county, state income tax, sales and car taxes, power and internet, and drive times to Atlanta, Chattanooga, Asheville and Knoxville.',
  path: '/compare/',
});

const ROWS: [string, (s: (typeof COMPARE.states)[number]) => React.ReactNode][] = [
  ['State income tax', (s) => <><b>{s.incomeTax ? pct(s.incomeTax) : 'None on wages'}</b>{s.incomeNote}</>],
  ['Property tax', (s) => <><b>{s.counties.map((c) => `${c.name} ${pct(c.rate)}`).join(' · ')}</b>{s.propertyNote}</>],
  ['Sales tax', (s) => <>{s.salesNote}</>],
  ['Buying a car', (s) => <>{s.carNote}</>],
  ['Power & internet', (s) => <>{s.utilitiesNote}</>],
  ['Working with Matt', (s) => <>{s.agentNote}</>],
];

export default function ComparePage() {
  const S = COMPARE.states;
  return (
    <main>
      <JsonLd data={breadcrumbLd('Compare the states', '/compare/')} />
      <PageHero eyebrow={COMPARE.eyebrow} title={COMPARE.title} lede={COMPARE.lede} actions={[['Compare tax bills', '#compare'], ['See it side by side', '#facts']]} />

      <CompareStates full />

      <Section id="facts" wide eyebrow="SIDE BY SIDE" title="What changes when you cross the line" intro="Property tax rates are shown as a share of market value for unincorporated areas. City limits, fire districts and exemptions change the bill, so check the exact parcel before you buy.">
        <div className="sxs" role="table" aria-label="North Carolina, Georgia and Tennessee compared">
          <div className="sxs__row sxs__row--head" role="row">
            <span role="columnheader" className="sxs__label" />
            {S.map((s) => <span key={s.k} role="columnheader" className="sxs__st" style={{ background: STATE_BG[s.k] }}><b>{s.k}</b>{s.name}</span>)}
          </div>
          {ROWS.map(([label, cell]) => (
            <div key={label} className="sxs__row" role="row">
              <span role="rowheader" className="sxs__label">{label}</span>
              {S.map((s) => <span key={s.k} role="cell" className="sxs__cell" data-st={s.k}>{cell(s)}</span>)}
            </div>
          ))}
        </div>
      </Section>

      <Section id="drives" wide eyebrow="DRIVE TIMES" title="Close to four cities, from any side" intro="Approximate drive times in normal traffic. Mountain roads are slower than the miles suggest, and snow days happen, so check your own route.">
        <div className="drives">
          <div className="drives__row drives__row--head">
            <span />
            {COMPARE.hubs.map((h) => <span key={h}>{h.toUpperCase()}</span>)}
          </div>
          {COMPARE.drives.map((d) => (
            <div key={d.from} className="drives__row">
              <span className="drives__from"><i style={{ background: STATE_BG[d.k] }}>{d.k}</i>{d.from}</span>
              {d.times.map((t, i) => <span key={i} className="drives__t"><small>{COMPARE.hubs[i]}</small>{t}</span>)}
            </div>
          ))}
        </div>
      </Section>

      <Section id="sources" eyebrow="SOURCES" title="Where these numbers come from" intro={`Checked ${COMPARE.checked}. Rates change every year; the official pages below have the current figures. Not tax or legal advice: talk to a tax professional about your situation.`}>
        <ol className="sources">
          {COMPARE.sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener" target="_blank">{s.label}</a></li>)}
        </ol>
      </Section>

      <Closer
        title="Not sure which side of the line?"
        text="Tell Matt how you'll use the place and he'll walk you through the trade-offs. North Carolina homes he handles himself; in Georgia and Tennessee he connects you with a trusted local agent."
        source="website-compare"
        topics={['Help me choose a state', 'Send me NC listings', 'Connect me with a GA or TN agent']}
        links={[['Homes for sale around Murphy, NC', '/buy/'], ['Second homes & short-term rental rules', '/second-homes/'], ['Things to do in all three states', '/things-to-do/']]}
      />
    </main>
  );
}
