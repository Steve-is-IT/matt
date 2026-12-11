import type { Metadata } from 'next';
import { PageHero } from '../../components/PageHero';
import { PhotoSlot, Ph } from '../../components/Ph';
import { Section, Cards, CtaBand, Reviews, JumpNav } from '../../components/Blocks';
import { QuickContact } from '../../components/QuickContact';
import Link from 'next/link';
import { TOWNS } from '../../lib/data';
import { SITE, PH } from '../../lib/site';

export const metadata: Metadata = { title: 'About Matt' };

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="ABOUT MATT"
        title="Based in Murphy. Out on the roads most days."
        lede="A broker on The Poltrock Team at RE/MAX Mountain Properties, helping people buy and sell homes, cabins, lake property and land in the far western corner of North Carolina."
        aside={<QuickContact />}
      >
        <JumpNav items={[['My story', 'bio'], ['What to expect', 'expect'], ['Areas', 'areas'], ['Reviews', 'reviews'], ['Credentials', 'credentials']]} />
      </PageHero>
      <section className="split" id="bio" aria-labelledby="bio-h">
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
      <Section id="expect" tone="card" eyebrow="WORKING TOGETHER" title="What you can count on">
        <Cards
          items={[
            { title: 'Same-day answers', text: 'Calls and texts get a reply the same day, including weekends.' },
            { title: 'Local homework', text: 'Permits, plats, septic records and road agreements checked before you commit.' },
            { title: 'A team behind me', text: 'The Poltrock Team and RE/MAX Mountain Properties back every deal, with years of local experience.' },
            { title: 'Straight talk', text: 'If a property has a problem road, a weak well or a steep driveway, you will hear it from me first.' },
            { title: 'Out-of-town friendly', text: 'Video tours, drone footage, and remote closings for buyers and sellers who live elsewhere.' },
            { title: 'Local connections', text: 'Lenders, inspectors, surveyors, well and septic pros, and closing attorneys I trust.' },
          ]}
        />
      </Section>
      <Section id="areas" eyebrow="WHERE I WORK" title="Areas I serve">
        <div className="tags tags--links">
          {TOWNS.filter((t) => t.st === 'NC').map((t) => <Link key={t.slug} href={`/towns/${t.slug}/`}>{t.name}</Link>)}
          <Link href="/lakes-land/">Hiwassee, Chatuge, Santeetlah and Fontana lakes</Link>
        </div>
        <p className="sect__body">Cherokee, Clay and Graham counties in North Carolina. Buying in North Georgia or East Tennessee? I&rsquo;ll introduce you to a trusted agent there.</p>
      </Section>

      <Section id="reviews" tone="card" eyebrow="WHAT CLIENTS SAY" title="Reviews">
        <Reviews />
      </Section>

      <Section id="credentials" eyebrow="CREDENTIALS" title="The fine print">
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
