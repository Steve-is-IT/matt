import type { Metadata } from 'next';
import { PageHero } from '../../components/PageHero';
import { PhotoSlot, Ph } from '../../components/Ph';
import { Section, Cards, CtaBand } from '../../components/Blocks';
import { SITE, PH } from '../../lib/site';

export const metadata: Metadata = { title: 'About Matt' };

export default function AboutPage() {
  return (
    <main>
      <PageHero eyebrow="ABOUT MATT" title="Based in Murphy. Out on the roads most days." />
      <section className="split" aria-labelledby="bio-h">
        <div className="split__photo"><PhotoSlot label="Matt outdoors: an overlook, a dock, a porch" /></div>
        <div className="split__copy">
          <span className="eyebrow eyebrow--brown">HI, I&rsquo;M MATT</span>
          <h2 id="bio-h">A broker who knows the back roads.</h2>
          <p>
            I&rsquo;m Matt Nicholson, a broker on The Poltrock Team at RE/MAX Mountain Properties in Murphy. I live here, and I spend my days driving the
            same roads my clients will drive to get home.
          </p>
          <p>
            Buying in the mountains means more than finding a pretty view. I&rsquo;ll pull the plat, walk the property line, find the well head, and ask the
            questions about roads and septic that out-of-town buyers don&rsquo;t know to ask. And you&rsquo;ll always hear back from me the same day.
          </p>
          <p><mark className="ph">[MATT&rsquo;S STORY: how he came to Murphy, what he did before real estate, what he does on a day off]</mark></p>
        </div>
      </section>
      <Section tone="card" eyebrow="WORKING TOGETHER" title="What you can count on">
        <Cards
          items={[
            { title: 'Same-day answers', text: 'Calls and texts get a reply the same day, including weekends.' },
            { title: 'Local homework', text: 'Permits, plats, septic records and road agreements checked before you commit.' },
            { title: 'A team behind me', text: 'The Poltrock Team and RE/MAX Mountain Properties back every deal, with years of local experience.' },
          ]}
        />
      </Section>
      <Section eyebrow="CREDENTIALS" title="The fine print">
        <dl className="facts">
          <div><dt>LICENSE</dt><dd>North Carolina Real Estate Broker, License <Ph value={SITE.ncLicense} label={PH.ncLicense} /></dd></div>
          <div><dt>TEAM</dt><dd>The Poltrock Team</dd></div>
          <div><dt>FIRM</dt><dd>RE/MAX Mountain Properties, {SITE.officeAddress}, {SITE.officeCityZip}</dd></div>
          <div><dt>SERVICE AREA</dt><dd>Cherokee, Clay and Graham counties, NC. Georgia and Tennessee through referral partners.</dd></div>
        </dl>
      </Section>
      <CtaBand title="Let's talk about what you're looking for." primary={['Contact Matt', '/contact/']} secondary={['See listings', '/buy/']} />
    </main>
  );
}
