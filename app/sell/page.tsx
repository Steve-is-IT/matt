import type { Metadata } from 'next';
import { PageHero } from '../../components/PageHero';
import { ContactForm } from '../../components/ContactForm';
import { Section, Steps, Cards } from '../../components/Blocks';

export const metadata: Metadata = { title: 'Sell your home or land' };

export default function SellPage() {
  return (
    <main>
      <PageHero
        eyebrow="SELLING"
        title="Sell your mountain home or land."
        lede="Buyers here come from Atlanta, Florida and all over. I price your place honestly, show it well, and make sure out-of-town buyers understand what they're getting."
      />
      <section className="split" aria-labelledby="value-h">
        <div className="split__copy">
          <span className="eyebrow eyebrow--brown">WHAT&rsquo;S IT WORTH?</span>
          <h2 id="value-h">Get a real home value, not a robot estimate.</h2>
          <p>
            Online estimates struggle in the mountains: one house has a long-range view and a paved road, the next has neither. I&rsquo;ll look at recent sales
            that actually compare, walk the property if you like, and send you a price range with the reasoning behind it.
          </p>
          <p>No cost, and no pressure to list.</p>
        </div>
        <ContactForm mode="value" source="website-sell" heading="Request a home value" placeholder="Anything I should know? (acreage, updates, timing)" className="contact contact--card" />
      </section>
      <Section id="steps" tone="card" eyebrow="HOW IT WORKS" title="How we'll sell it">
        <Steps
          items={[
            { title: 'Price it right', text: 'A pricing review based on sales that truly compare: view, road, acreage, water and condition.' },
            { title: 'Get it ready', text: 'A short list of fixes that matter, plus gathering the paperwork buyers ask for: survey, septic permit, well records, road agreement.' },
            { title: 'Show it well', text: 'Professional photos, and video or drone where it helps buyers understand the land and the view.' },
            { title: 'Reach the right buyers', text: 'Listed on the MLS and through The Poltrock Team’s marketing, so out-of-state buyers find it.' },
            { title: 'Negotiate', text: 'I help you weigh offers, the due diligence fee and timing, then handle requests after inspections.' },
            { title: 'Close', text: 'I work with the closing attorney so the day goes smoothly, even if you are out of town.' },
          ]}
        />
      </Section>
      <Section eyebrow="GOOD TO HAVE ON HAND" title="Paperwork that speeds up a mountain sale">
        <Cards
          cols={4}
          items={[
            { title: 'Survey or plat', text: 'Your most recent survey, or the recorded plat.' },
            { title: 'Septic permit', text: 'The county permit and any pumping or repair records.' },
            { title: 'Well records', text: 'Depth, flow and any water test results you have.' },
            { title: 'Road agreement', text: 'Any easement or road maintenance agreement, and HOA documents.' },
          ]}
        />
      </Section>
    </main>
  );
}
