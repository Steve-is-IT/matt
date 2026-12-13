import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd, JsonLd } from '../../lib/seo';
import { PageHero } from '../../components/PageHero';
import { COPY, hero } from '../../lib/copy';
import { Listings } from '../../components/Listings';
import { MortgageCalc } from '../../components/Calculators';
import { IdxWidget } from '../../components/IdxWidget';
import Link from 'next/link';
import { Section, Rows, Faq, Closer } from '../../components/Blocks';
import { AREAS_PAGES, areaHref } from '../../lib/areas';

export const metadata: Metadata = pageMeta({
  title: 'Murphy, NC Homes for Sale: Cabins, Lake Homes & Land',
  description: 'Search homes, cabins, lake houses and land for sale in Murphy, Andrews, Hayesville and Robbinsville, NC, with North Georgia and East Tennessee next door. Payment calculator and a mountain buyer’s checklist.',
  path: '/buy/',
});

export default function BuyPage() {
  return (
    <main>
      <JsonLd data={breadcrumbLd('Homes for sale', '/buy/')} />
      <PageHero {...hero(COPY.buy)} actions={[['Search homes for sale', '#listings'], ['Get new listings by email', '#contact']]} />

      <Listings browse eyebrow="SEARCH LISTINGS" heading="Mountain homes and land for sale" />
      <IdxWidget title="More homes for sale near Murphy" />

      <Section id="areas" eyebrow="BROWSE BY AREA" title="Homes for sale by town and lake." intro="Cherokee, Clay and Graham counties, North Carolina. Looking in North Georgia or East Tennessee? Matt connects you with a trusted local agent.">
        <ul className="arealist">
          {AREAS_PAGES.map((a) => (
            <li key={a.slug}>
              <Link href={areaHref(a)}>{a.kind === 'lake' ? `${a.name} homes` : `${a.name}, NC homes`}</Link>
              <span>{a.county} Co.</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="process"
        eyebrow="HOW IT WORKS"
        title="Buying a home in North Carolina, start to finish."
        intro="North Carolina is an attorney-closing state: a real estate attorney you choose handles the title search and the closing. Most purchases take 30 to 45 days from contract to keys."
      >
        <Rows
          numbered
          items={[
            { title: 'Talk it through, get pre-approved', text: 'Full-time or weekend, lake or land, how far from town. A lender letter early matters here: land and rural homes can need a different loan.' },
            { title: 'Tour with a plan', text: 'We look at the road, slope, water and neighbors, not just the house. Out of state? I walk it with you on a video call.' },
            { title: 'Offer and due diligence', text: 'You pay the seller a negotiated due diligence fee for time to inspect before you are committed. I help you set the number and the days.' },
            { title: 'Inspect everything', text: 'Home inspection, well flow and water test, septic, survey and a termite report. For land: perc test and legal road access.' },
            { title: 'Close with your attorney', text: 'Your attorney handles title, the deed and the funds. Many buyers sign remotely.' },
          ]}
        />
      </Section>

      <Section id="mountain-checklist" eyebrow="BEFORE YOU BUY" title="What's different about mountain property.">
        <Rows
          cols={2}
          items={[
            { title: 'Well and water', text: 'Most rural homes have a private well. Test flow and quality before due diligence ends.' },
            { title: 'Septic permit', text: 'Pull the permit from the county. A bigger house needs a bigger permit.' },
            { title: 'Road access', text: 'Public, private or easement? Who plows it, and is there a maintenance agreement?' },
            { title: 'Survey lines', text: 'Old deeds describe lines by trees and creeks. A new survey shows what you are buying.' },
            { title: 'Slope', text: 'Steep lots can mean retaining walls, special foundations and long driveways.' },
            { title: 'Insurance and internet', text: 'Quote insurance early. Check internet at the exact address: fiber is spreading, not everywhere.' },
          ]}
        />
      </Section>

      <Section id="payments" wide eyebrow="WHAT WILL IT COST?" title="Mortgage payment calculator" intro="Property tax here runs well under the national average. Insurance and road dues vary a lot from one property to the next, so change any number.">
        <MortgageCalc />
      </Section>

      <Section id="faq" eyebrow="QUESTIONS" title="Buying in the mountains: common questions">
        <Faq
          items={[
            { q: 'What is a due diligence fee?', a: 'In North Carolina the buyer pays the seller a negotiated fee for a period to inspect and decide. Walk away during that period and the seller keeps the fee; buy and it is credited toward the price.' },
            { q: 'How much are closing costs for a buyer?', a: 'Budget around 2 to 4 percent of the price for lender fees, the closing attorney, title insurance, recording, and prepaid taxes and insurance. Your lender’s Loan Estimate gives the exact number.' },
            { q: 'Are there first-time buyer programs in Western NC?', a: 'Yes. Ask a lender about NC Housing Finance Agency down payment help. Much of rural Western NC also qualifies for USDA loans with little or no down payment, and VA and FHA loans are common.' },
            { q: 'Can I buy without coming to the mountains?', a: 'Yes. Many buyers tour by video, have inspections done while away and sign closing documents remotely. Most still like to see the property once before closing.' },
            { q: 'Can I rent out a cabin?', a: 'It depends on the county, any HOA or restrictive covenants, and the property itself. Matt checks the rules for the specific address before you make an offer. The second homes guide lists the county rules.' },
            { q: 'Can you help me buy in North Georgia or East Tennessee?', a: 'Matt is licensed in North Carolina. For Blairsville, Blue Ridge, Hiawassee or Copperhill he connects you with a trusted local agent and stays in touch through the search.' },
            { q: 'Does it cost anything to work with Matt?', a: 'How Matt is paid is spelled out in a written buyer agreement you sign before touring. Compensation is negotiable, and it is often paid by the seller as part of the deal.' },
          ]}
        />
      </Section>

      <Closer
        title="Tell me what you're looking for."
        text="Town, budget, lake or land, and when. I'll send listings that fit, including ones that haven't hit the big sites yet."
        source="website-buy"
        placeholder="Town, budget, lake or land, timing"
        topics={['Send me new listings that fit', 'Schedule a showing', 'Send the mountain buyer’s guide', 'Just a question']}
        links={[['Things to do around Murphy, NC', '/things-to-do/'], ['Compare NC, GA & TN property taxes', '/compare/'], ['Second homes & short-term rental rules', '/second-homes/']]}
      />
    </main>
  );
}
