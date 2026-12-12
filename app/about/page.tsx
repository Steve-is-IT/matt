import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd, JsonLd } from '../../lib/seo';
import { PageHero } from '../../components/PageHero';
import { COPY, hero, paragraphs } from '../../lib/copy';
import { asset } from '../../lib/asset';
import { PhotoSlot, Ph } from '../../components/Ph';
import { Section, Cards, CtaBand, Reviews, JumpNav } from '../../components/Blocks';
import { QuickContact } from '../../components/QuickContact';
import Link from 'next/link';
import { TOWNS, areaKey } from '../../lib/data';
import { SITE, PH } from '../../lib/site';

export const metadata: Metadata = pageMeta({ title: 'About Matt Nicholson | Murphy, NC Real Estate Broker, RE/MAX', absoluteTitle: true, description: 'Matt Nicholson is a real estate broker in Murphy, NC with The Poltrock Team at RE/MAX Mountain Properties, helping buyers and sellers across Cherokee, Clay and Graham counties and the tri-state mountains.', path: '/about/' });

export default function AboutPage() {
  return (
    <main>
      <JsonLd data={breadcrumbLd('About', '/about/')} />
      <PageHero
        {...hero(COPY.about)}
        aside={<QuickContact />}
      >
        <JumpNav items={[['My story', 'bio'], ['What to expect', 'expect'], ['Areas', 'areas'], ['Reviews', 'reviews'], ['Credentials', 'credentials']]} />
      </PageHero>
      <section className="split" id="bio" aria-labelledby="bio-h">
        <div className="split__photo">{COPY.about.photo ? <img src={asset(COPY.about.photo)} alt="Matt Nicholson" /> : <PhotoSlot label="Matt outdoors: an overlook, a dock, a porch" />}</div>
        <div className="split__copy">
          <span className="eyebrow eyebrow--brown">HI, I&rsquo;M MATT</span>
          <h2 id="bio-h">{COPY.about.bioHeading}</h2>
          {paragraphs(COPY.about.story).map((t, i) => <p key={i}>{t}</p>)}
          {paragraphs(COPY.about.story).length < 3 && <p><mark className="ph">[MATT&rsquo;S STORY: how he came to Murphy, what he did before real estate, what he does on a day off]</mark></p>}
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
          {TOWNS.filter((t) => t.st === 'NC').map((t) => <Link key={t.slug} href={`/things-to-do/?area=${areaKey(t.county, t.st)}`}>{t.name}</Link>)}
          <Link href="/things-to-do/?cat=lakes">Hiwassee, Chatuge, Santeetlah and Fontana lakes</Link>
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
      <CtaBand title="Let's talk about what you're looking for." primary={['Contact Matt', '/contact/']} secondary={['Browse homes for sale', '/buy/']} />
    </main>
  );
}
