import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd, JsonLd } from '../../lib/seo';
import { PageHero } from '../../components/PageHero';
import { COPY, hero } from '../../lib/copy';
import { NetProceedsCalc } from '../../components/Calculators';
import { Section, Rows, Faq, Closer } from '../../components/Blocks';

export const metadata: Metadata = pageMeta({
  title: 'Sell Your Home in Murphy, NC: Free Home Value',
  description: 'Selling a mountain home, cabin, lake house or land in Murphy, Hayesville, Andrews or Robbinsville, NC? Get a free home value, a seller net sheet and a marketing plan built for out-of-town buyers.',
  path: '/sell/',
});

export default function SellPage() {
  return (
    <main>
      <JsonLd data={breadcrumbLd('Sell', '/sell/')} />
      <PageHero {...hero(COPY.sell)} actions={[['Get my free home value', '#contact'], ['Estimate what I’d walk away with', '#net']]} />

      <Section id="net" wide eyebrow="SELLER NET SHEET" title="What you'd walk away with" intro="A rough estimate after the mortgage payoff and costs of sale. In North Carolina the seller pays the excise tax ($1 per $500) and usually the deed preparation.">
        <NetProceedsCalc />
      </Section>

      <Section
        id="plan"
        eyebrow="THE PLAN"
        title="How your home gets sold."
        intro="From listing to closing commonly runs two to three months here, depending on price, season and property type. You get a short update every week."
      >
        <Rows
          numbered
          items={[
            { title: 'Price it right', text: 'A range based on sales that truly compare: view, road, acreage, water and condition. Not an algorithm.' },
            { title: 'Paperwork up front', text: 'Survey, septic permit, well records and road agreements gathered before we list, so buyers can say yes sooner.' },
            { title: 'Photos, drone and video', text: 'Shot for the best light, with aerials that show the acreage, the lake or the ridge for buyers who live hours away.' },
            { title: 'Everywhere buyers look', text: 'The local MLS (which feeds Zillow, Realtor.com and the rest), The Poltrock Team’s buyers, and targeted social and email.' },
            { title: 'Offers and due diligence', text: 'I help you weigh price, the due diligence fee, terms and timing, then handle repair requests with you.' },
            { title: 'Closing', text: 'I work with the closing attorney so the day goes smoothly, even if you are out of town.' },
          ]}
        />
      </Section>

      <Section id="prep" eyebrow="GETTING READY" title="Before you list.">
        <Rows
          cols={2}
          items={[
            { title: 'Let the view lead', text: 'Clear counters, pack extras, open up porches and decks.' },
            { title: 'Small fixes first', text: 'Leaky faucets, sticky doors and soft deck boards all show up in inspections.' },
            { title: 'Service the systems', text: 'Pump the septic, service the HVAC and keep the receipts.' },
            { title: 'Mark the lines', text: 'Flag the survey corners. Land buyers want to walk the boundaries.' },
          ]}
        />
      </Section>

      <Section id="faq" eyebrow="QUESTIONS" title="Selling a home in Western NC: common questions">
        <Faq
          items={[
            { q: 'What does it cost to sell a house in North Carolina?', a: 'The commission (negotiable), the NC excise tax of $1 per $500 of the price, deed preparation, your mortgage payoff, prorated property taxes, and any repairs or concessions you agree to. The net sheet above gives a rough number.' },
            { q: 'Should I make repairs before listing?', a: 'Fix safety items and anything an inspector will flag, and skip big remodels. Matt will walk through and tell you which fixes pay off.' },
            { q: 'What is a due diligence fee, as a seller?', a: 'The buyer pays you a negotiated, usually non-refundable fee for time to inspect. If they walk away you keep it; if they buy it is credited toward the price.' },
            { q: 'Can I sell while I live out of state?', a: 'Yes. Matt handles showings, coordinates vendors and keeps you updated, and the closing attorney can arrange for you to sign remotely.' },
            { q: 'How do you price mountain land?', a: 'By comparable land sales adjusted for access, road type, slope, views, water, perc and utilities. Two tracts of the same size can be worth very different amounts.' },
            { q: 'What disclosures do I need?', a: 'North Carolina sellers generally complete the Residential Property and Owners’ Association Disclosure Statement and the Mineral and Oil and Gas Rights Mandatory Disclosure Statement. Matt gives you the current forms.' },
          ]}
        />
      </Section>

      <Closer
        title="What's your place worth?"
        text="A free, no-pressure home value: a price range and the reasoning behind it, usually within a day."
        source="website-sell"
        mode="value"
        placeholder="Anything I should know? Acreage, updates, timing"
        links={[['Homes for sale around Murphy, NC', '/buy/'], ['Second homes & short-term rental rules', '/second-homes/'], ['About Matt Nicholson', '/about/']]}
      />
    </main>
  );
}
