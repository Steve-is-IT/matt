import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd, JsonLd } from '../../lib/seo';
import { PageHero } from '../../components/PageHero';
import { COPY, hero } from '../../lib/copy';
import { Listings } from '../../components/Listings';
import { FeaturedHome } from '../../components/FeaturedHome';
import { MortgageCalc } from '../../components/Calculators';
import { IdxWidget } from '../../components/IdxWidget';
import { LeadForm } from '../../components/LeadForm';
import { NAME_FIELDS } from '../../lib/leadFields';
import { Section, Steps, Checklist, Cards, CtaBand, Note, Faq, Reviews, JumpNav } from '../../components/Blocks';
import { TOWNS } from '../../lib/data';

export const metadata: Metadata = pageMeta({ title: 'Homes, Cabins & Land for Sale in Murphy, NC', description: 'Search mountain homes, cabins, lakefront property and land for sale in Murphy, Andrews, Hayesville and Robbinsville, NC, plus North Georgia and East Tennessee. Payment calculator, showings and buyer guides.', path: '/buy/' });

const NC_TOWNS = TOWNS.filter((t) => t.st === 'NC').map((t) => t.name);

export default function BuyPage() {
  return (
    <main>
      <JsonLd data={breadcrumbLd('Buy', '/buy/')} />
      <PageHero
        {...hero(COPY.buy)}
        aside={<FeaturedHome />}
      >
        <JumpNav items={[['Listings', 'listings'], ['Showings', 'showings'], ['Payments', 'payments'], ['Alerts', 'alerts'], ['First-time & relocating', 'guides'], ['How it works', 'process'], ['FAQ', 'faq']]} />
      </PageHero>

      <Listings browse eyebrow="ALL LISTINGS" heading="Homes and land for sale" />
      <IdxWidget title="More homes for sale near Murphy" />

      <section className="duo" id="showings" aria-label="Open houses and showings">
        <div className="duo__col">
          <span className="eyebrow eyebrow--brown">OPEN HOUSES</span>
          <h2>This week&rsquo;s open houses</h2>
          <p className="sect__body">Open houses from the team&rsquo;s listings will show here automatically once the IDX feed is connected. Most mountain property is shown by appointment, so a private showing is usually easier.</p>
          <ul className="openhouses">
            {[1, 2].map((i) => (
              <li key={i}>
                <span className="openhouses__date"><mark className="ph">[SAT]</mark><b><mark className="ph">[DATE]</mark></b></span>
                <span><b><mark className="ph">[LISTING TITLE]</mark></b><br /><mark className="ph">[TOWN · TIME]</mark></span>
              </li>
            ))}
          </ul>
        </div>
        <LeadForm
          heading="Schedule a showing"
          text="Tell me which property and when works. Out of state? I can walk it with you on a video call."
          source="website-buy-showing"
          submit="Request a showing"
          fields={[
            ...NAME_FIELDS,
            { name: 'property', label: 'Property address or listing' },
            { name: 'date', label: 'Preferred date', type: 'date', half: true },
            { name: 'how', label: 'How', type: 'select', options: ['In person', 'Video tour'], half: true },
          ]}
        />
      </section>

      <Section id="payments" tone="card" eyebrow="WHAT WILL IT COST?" title="Payment calculator" intro="Change any number. Property tax rates here run well under the national average, but insurance and road dues vary a lot from one property to the next.">
        <MortgageCalc />
      </Section>

      <section className="duo" id="alerts" aria-label="Listing alerts and buyer's guide">
        <LeadForm
          heading="Get new listings first"
          text="New listings that match, sent as soon as they hit the market. Change or stop them any time."
          source="website-buy-alerts"
          submit="Start my alerts"
          fields={[
            ...NAME_FIELDS,
            { name: 'area', label: 'Area', type: 'select', options: ['Anywhere nearby', ...NC_TOWNS, 'Lake property', 'North Georgia (referral)', 'East Tennessee (referral)'], half: true },
            { name: 'type', label: 'Looking for', type: 'select', options: ['Any', 'Home', 'Cabin', 'Lakefront', 'Land'], half: true },
            { name: 'price', label: 'Price range', type: 'select', options: ['Any price', 'Under $300K', '$300K–$500K', '$500K–$800K', '$800K+'] },
          ]}
        />
        <LeadForm
          tone="dark"
          heading="The mountain buyer's guide"
          text="A short guide to buying in Cherokee, Clay and Graham counties: wells and septic, roads, lake rules, what to inspect, and how closing works in North Carolina."
          source="website-buy-guide"
          submit="Send me the guide"
          done="Thanks. Matt will send the guide today."
          fields={[{ name: 'name', label: 'Name', required: true, autoComplete: 'name' }, { name: 'contact', label: 'Email', type: 'email', required: true, autoComplete: 'email' }]}
        />
      </section>

      <Section id="guides" eyebrow="WHERE ARE YOU STARTING FROM?" title="First-time buyers and relocating">
        <div className="cards cards--2">
          <article className="card">
            <span className="card__label">FIRST-TIME BUYERS</span>
            <h3>Your first home</h3>
            <ul className="ticks">
              <li>Ask a lender about NC Housing Finance Agency programs and down payment help.</li>
              <li>Much of rural Western NC qualifies for USDA loans, which can mean little or no down payment.</li>
              <li>VA loans for veterans; FHA for lower down payments.</li>
              <li>Budget for inspections, the due diligence fee, and closing costs, not just the down payment.</li>
            </ul>
          </article>
          <article className="card">
            <span className="card__label">RELOCATING</span>
            <h3>Moving from out of the area</h3>
            <ul className="ticks">
              <li>Video tours and drone footage so you can rule places out from home.</li>
              <li>Help planning a scouting trip: towns, roads, and a short list worth seeing.</li>
              <li>Internet, cell signal, and drive times to groceries and the hospital checked for each address.</li>
              <li>Remote closing with your NC closing attorney if you can&rsquo;t be here.</li>
            </ul>
          </article>
        </div>
      </Section>

      <Section id="process" tone="card" eyebrow="HOW IT WORKS" title="From first call to closing" intro="North Carolina is an attorney-closing state: a real estate attorney you choose handles the title search and the closing. A typical purchase takes 30 to 45 days from contract to keys.">
        <Steps
          items={[
            { title: 'Talk it through', text: 'Tell me what you want: full-time or weekend, lake or land, how far from town. I will tell you honestly which areas fit.' },
            { title: 'Get pre-approved', text: 'A lender letter makes your offer stronger. Land and rural homes can need a different loan, so it pays to ask early.' },
            { title: 'Tour with a plan', text: 'We look at roads, slope, water and the neighbors, not just the house. I can tour by video if you live out of state.' },
            { title: 'Make an offer', text: 'NC uses a due diligence period: you pay a due diligence fee to the seller for time to investigate before you are committed.' },
            { title: 'Inspect everything', text: 'Home inspection, well flow and water test, septic inspection, survey, and a WDIR (termite) report. For land, perc and road access.' },
            { title: 'Close with an attorney', text: 'Your closing attorney runs the title search and handles the deed and funds. Many buyers close remotely.' },
          ]}
        />
      </Section>

      <Section id="mountain-checklist" eyebrow="BEFORE YOU BUY" title="What's different about mountain property">
        <Checklist
          items={[
            { title: 'Well and water', text: 'Most rural homes have a private well. Test the flow rate and the water quality before due diligence ends.' },
            { title: 'Septic system', text: 'Ask the county health department for the permit on file, and have the system pumped and inspected. A bigger house needs a bigger permit.' },
            { title: 'Road access and maintenance', text: 'Is the road public, private or a deeded easement? Who plows and grades it? Is there a road maintenance agreement?' },
            { title: 'Survey and boundaries', text: 'Old deeds can describe lines by trees and creeks. A new survey shows what you are actually buying.' },
            { title: 'Slope and building sites', text: 'Steep lots can need retaining walls, special foundations or long driveways. Look at the cost of the site, not just the land.' },
            { title: 'Insurance and internet', text: 'Get insurance quotes early, since fire protection distance matters. Check internet at the actual address: fiber is spreading but not everywhere.' },
          ]}
        />
      </Section>

      <Section id="faq" tone="card" eyebrow="QUESTIONS" title="Buyer FAQ">
        <Faq
          items={[
            { q: 'What is a due diligence fee?', a: 'In North Carolina, the buyer pays the seller a negotiated fee for a period to inspect and decide. If you walk away during that period, the seller keeps the fee; if you buy, it is credited toward the price.' },
            { q: 'Do I need to be pre-approved before touring?', a: 'Not to start looking, but most sellers expect a pre-approval or proof of funds with an offer. Land loans and rural properties can have different rules, so talk to a lender early.' },
            { q: 'How much are closing costs?', a: 'Buyers here typically budget around 2 to 4 percent of the price for lender fees, the closing attorney, title insurance, recording and prepaid taxes and insurance. Your lender gives you an exact Loan Estimate.' },
            { q: 'Can I buy without coming to the mountains?', a: 'Yes. Many buyers tour by video, have inspections done while away, and sign closing documents remotely. Most still like to see the property once before closing.' },
            { q: 'Can I rent out a cabin?', a: 'It depends on the county, any HOA or restrictive covenants, and the property itself. Matt checks the rules for the specific address before you make an offer.' },
            { q: 'Does it cost anything to work with Matt?', a: 'How Matt is paid is spelled out in a written buyer agreement you sign before touring. Compensation is negotiable, and it is often paid by the seller as part of the deal.' },
          ]}
        />
      </Section>

      <Section eyebrow="WHAT CLIENTS SAY" title="Reviews">
        <Reviews />
        <Note>
          Looking in Georgia or Tennessee? Matt is licensed in North Carolina and will connect you with a trusted local agent across the line, and stay in touch through the search.
        </Note>
      </Section>

      <CtaBand title="Tell me what you're looking for." text="I'll send listings that fit, including ones that haven't hit the internet yet." primary={['Contact Matt', '/contact/']} secondary={['Things to do here', '/things-to-do/']} />
    </main>
  );
}
