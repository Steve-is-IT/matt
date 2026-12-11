import type { Metadata } from 'next';
import { PageHero } from '../../components/PageHero';
import { Listings } from '../../components/Listings';
import { Section, Steps, Checklist, CtaBand, Note } from '../../components/Blocks';

export const metadata: Metadata = { title: 'Buy a mountain home' };

export default function BuyPage() {
  return (
    <main>
      <PageHero
        eyebrow="BUYING IN THE MOUNTAINS"
        title="Buy a home, cabin or land in the mountains."
        lede="Mountain property has its own checklist: wells, septic, steep roads, survey lines and lake rules. I walk you through all of it before you sign anything."
      />
      <Listings browse eyebrow="ALL LISTINGS" heading="Homes and land for sale" />
      <Section id="process" eyebrow="HOW IT WORKS" title="From first call to closing" intro="North Carolina is an attorney-closing state: a real estate attorney you choose handles the title search and the closing. Here is how a typical purchase goes.">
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
      <Section id="mountain-checklist" tone="card" eyebrow="BEFORE YOU BUY" title="What's different about mountain property">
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
      <Section eyebrow="BUYING ACROSS STATE LINES" title="Looking in Georgia or Tennessee?">
        <Note>
          Matt is licensed in North Carolina. If the right home is across the line in Georgia or Tennessee, he will connect you with a trusted local agent there and
          stay in touch through the whole search.
        </Note>
      </Section>
      <CtaBand title="Tell me what you're looking for." text="I'll send listings that fit, including ones that haven't hit the internet yet." primary={['Contact Matt', '/contact/']} secondary={['Explore the towns', '/towns/']} />
    </main>
  );
}
