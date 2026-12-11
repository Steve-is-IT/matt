import type { Metadata } from 'next';
import { PageHero } from '../../components/PageHero';
import { ContactForm } from '../../components/ContactForm';
import { NetProceedsCalc } from '../../components/Calculators';
import { PhotoSlot } from '../../components/Ph';
import { Section, Steps, Cards, Checklist, CtaBand, Faq, Reviews, JumpNav } from '../../components/Blocks';

export const metadata: Metadata = { title: 'Sell your home or land' };

export default function SellPage() {
  return (
    <main>
      <PageHero
        eyebrow="SELLING"
        title="Sell your mountain home or land."
        lede="Buyers here come from Atlanta, Florida and all over. I price your place honestly, show it well, and make sure out-of-town buyers understand what they're getting."
      >
        <JumpNav items={[['Home value', 'value'], ['Net sheet', 'net'], ['Marketing', 'marketing'], ['Prep', 'prep'], ['Timeline', 'timeline'], ['Recently sold', 'sold'], ['FAQ', 'faq']]} />
      </PageHero>

      <section className="split" id="value" aria-labelledby="value-h">
        <div className="split__copy">
          <span className="eyebrow eyebrow--brown">WHAT&rsquo;S IT WORTH?</span>
          <h2 id="value-h">Get a real home value, not a robot estimate.</h2>
          <p>
            Online estimates struggle in the mountains: one house has a long-range view and a paved road, the next has neither. I&rsquo;ll look at recent sales
            that actually compare, walk the property if you like, and send you a price range with the reasoning behind it.
          </p>
          <ul className="ticks">
            <li>Comparable sales with view, road, acreage and water accounted for</li>
            <li>What buyers are paying right now, and how long homes are taking to sell</li>
            <li>A short list of fixes worth making, and ones that aren&rsquo;t</li>
          </ul>
          <p>No cost, and no pressure to list.</p>
        </div>
        <ContactForm mode="value" source="website-sell" heading="Request a home value" placeholder="Anything I should know? (acreage, updates, timing)" className="contact contact--card" />
      </section>

      <Section id="net" tone="card" eyebrow="WHAT WILL YOU WALK AWAY WITH?" title="Seller net sheet" intro="A rough estimate of what you keep after the mortgage payoff and costs of sale. In North Carolina the seller pays the excise (revenue stamp) tax and usually the deed preparation.">
        <NetProceedsCalc />
      </Section>

      <Section id="marketing" eyebrow="MARKETING PLAN" title="How buyers will find your place">
        <Cards
          cols={4}
          items={[
            { label: '01', title: 'Professional photos', text: 'Bright, true-to-life photos of the home, the view and the land, scheduled for the best light.' },
            { label: '02', title: 'Drone and video', text: 'Aerials that show acreage, the lake or the ridge, plus a video walkthrough for out-of-town buyers.' },
            { label: '03', title: 'MLS and major sites', text: 'Listed on the local MLS, which feeds the big home-search sites where most buyers start.' },
            { label: '04', title: 'Team reach', text: 'Shared with The Poltrock Team’s buyers and website, and with agents across the region.' },
            { label: '05', title: 'Social and email', text: 'Targeted social posts and emails to buyers already searching for homes like yours.' },
            { label: '06', title: 'Property facts', text: 'Survey, septic permit, well records and road agreements gathered up front, so buyers can say yes sooner.' },
            { label: '07', title: 'Showings with feedback', text: 'Scheduled showings and open houses, with buyer feedback passed along to you.' },
            { label: '08', title: 'Weekly updates', text: 'A short update every week: views, showings, feedback and what we should adjust.' },
          ]}
        />
      </Section>

      <Section id="prep" tone="card" eyebrow="GETTING READY" title="Pre-listing checklist">
        <Checklist
          items={[
            { title: 'Clear the clutter', text: 'Pack away extras, clear counters, and open up porches and decks so the view is the star.' },
            { title: 'Small fixes first', text: 'Leaky faucets, sticky doors, burned-out bulbs and soft spots on decks show up in inspections.' },
            { title: 'Service the systems', text: 'Have the septic pumped and the HVAC serviced, and keep the receipts for buyers.' },
            { title: 'Curb appeal and access', text: 'Grade or patch the driveway, trim brush, and make sure the house number is easy to find.' },
            { title: 'Mark the lines', text: 'If you have a survey, flag the corners. Buyers of land want to walk the boundaries.' },
            { title: 'Gather the paperwork', text: 'Survey or plat, septic permit, well records, road agreement, HOA documents and recent utility bills.' },
          ]}
        />
      </Section>

      <Section id="timeline" eyebrow="TIMELINE" title="How a sale usually goes" intro="Every sale is different. From listing to closing commonly runs two to three months here, depending on price, season and property type.">
        <Steps
          items={[
            { title: 'Price it right (week 1)', text: 'A pricing review based on sales that truly compare: view, road, acreage, water and condition.' },
            { title: 'Prep and photos (weeks 1–2)', text: 'Fixes that matter, then photos, drone and video once the place is ready.' },
            { title: 'Go live', text: 'On the MLS and major sites, with the team and social marketing running at the same time.' },
            { title: 'Offers and negotiation', text: 'I help you weigh price, the due diligence fee, terms and timing, not just the top number.' },
            { title: 'Due diligence (often 2–4 weeks)', text: 'The buyer inspects, appraises and finalizes the loan. I handle repair requests with you.' },
            { title: 'Closing', text: 'I work with the closing attorney so the day goes smoothly, even if you are out of town.' },
          ]}
        />
      </Section>

      <Section id="sold" tone="card" eyebrow="RECENTLY SOLD" title="Recent sales">
        <div className="cards cards--3">
          {[1, 2, 3].map((i) => (
            <article key={i} className="card sold">
              <div className="sold__img"><PhotoSlot label="Sold property photo" /><span className="sold__tag">SOLD</span></div>
              <h3><mark className="ph">[SOLD PRICE]</mark></h3>
              <p><mark className="ph">[TOWN, STATE · BEDS/BATHS/ACRES]</mark></p>
              <p className="sold__meta"><mark className="ph">[REPRESENTED SELLER / BUYER · MONTH YEAR]</mark></p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="faq" eyebrow="QUESTIONS" title="Seller FAQ">
        <Faq
          items={[
            { q: 'What does it cost to sell?', a: 'Typical costs are the commission (negotiable), the NC excise tax of $1 per $500 of the price, deed preparation, your mortgage payoff, prorated property taxes, and any repairs or concessions you agree to. The net sheet above gives a rough number.' },
            { q: 'Should I make repairs before listing?', a: 'Fix safety items and anything an inspector will flag, and skip big remodels. Matt will walk through and tell you which fixes pay off.' },
            { q: 'What is a due diligence fee, as a seller?', a: 'The buyer pays you a negotiated, usually non-refundable fee for time to inspect. If they walk away, you keep it; if they buy, it is credited toward the price.' },
            { q: 'Can I sell while I live out of state?', a: 'Yes. Matt can handle showings, coordinate vendors and keep you updated, and the closing attorney can arrange for you to sign remotely.' },
            { q: 'How do you price land?', a: 'By comparable land sales adjusted for access, road type, slope, views, water, perc and utilities. Two tracts of the same size can be worth very different amounts.' },
            { q: 'What disclosures do I need?', a: 'North Carolina sellers generally complete the Residential Property and Owners’ Association Disclosure Statement and the Mineral and Oil and Gas Rights Mandatory Disclosure Statement. Matt will give you the current forms.' },
          ]}
        />
      </Section>

      <Section tone="card" eyebrow="WHAT CLIENTS SAY" title="Reviews">
        <Reviews />
      </Section>

      <CtaBand title="Thinking about selling?" text="Start with a free, no-pressure home value. You'll get a range and the reasoning behind it." primary={['Request a home value', '#value']} secondary={['Contact Matt', '/contact/']} />
    </main>
  );
}
