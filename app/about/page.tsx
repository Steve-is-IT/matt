import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta, breadcrumbLd, JsonLd } from '../../lib/seo';
import { PageHero } from '../../components/PageHero';
import { COPY, hero, paragraphs } from '../../lib/copy';
import { asset } from '../../lib/asset';
import { PhotoSlot, Ph } from '../../components/Ph';
import { Section, Rows, Closer } from '../../components/Blocks';
import { AREAS_PAGES, areaHref } from '../../lib/areas';
import { SITE, PH } from '../../lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Matt Nicholson | Murphy, NC Real Estate Agent, RE/MAX Mountain Properties',
  absoluteTitle: true,
  description: 'Matt Nicholson is a real estate broker in Murphy, NC with The Poltrock Team at RE/MAX Mountain Properties, helping buyers and sellers across Cherokee, Clay and Graham counties and the tri-state mountains.',
  path: '/about/',
});

export default function AboutPage() {
  const story = paragraphs(COPY.about.story);
  return (
    <main>
      <JsonLd data={breadcrumbLd('About Matt', '/about/')} />
      <PageHero {...hero(COPY.about)} actions={[['Call or text Matt', '#contact'], ['See homes for sale', '/buy/']]} />

      <section className="split about" id="bio" aria-labelledby="bio-h">
        <div className="split__photo">{COPY.about.photo ? <img src={asset(COPY.about.photo)} alt="Matt Nicholson, real estate broker in Murphy, NC" /> : <PhotoSlot label="Matt outdoors: an overlook, a dock, a porch" />}</div>
        <div className="split__copy">
          <span className="ix__eyebrow">HI, I&rsquo;M MATT</span>
          <h2 id="bio-h">{COPY.about.bioHeading}</h2>
          {story.map((t, i) => <p key={i}>{t}</p>)}
          {story.length < 3 && <p><mark className="ph">[MATT&rsquo;S STORY: how he came to Murphy, what he did before real estate, what he does on a day off]</mark></p>}
        </div>
      </section>

      <Section id="expect" eyebrow="WORKING TOGETHER" title="What you can count on.">
        <Rows
          cols={2}
          items={[
            { title: 'Same-day answers', text: 'Calls and texts get a reply the same day, weekends included.' },
            { title: 'Straight talk', text: 'A problem road, a weak well or a steep driveway: you hear it from me first.' },
            { title: 'Local homework', text: 'Plats, septic permits and road agreements checked before you commit.' },
            { title: 'A team behind me', text: 'The Poltrock Team and RE/MAX Mountain Properties back every deal.' },
          ]}
        />
      </Section>

      <Section id="areas" eyebrow="WHERE I WORK" title="Areas I serve." intro="Cherokee, Clay and Graham counties in North Carolina. Buying in North Georgia or East Tennessee? I'll introduce you to a trusted agent there and stay in the loop.">
        <ul className="arealist">
          {AREAS_PAGES.map((a) => (
            <li key={a.slug}>
              <Link href={areaHref(a)}>{a.kind === 'lake' ? `${a.name} homes for sale` : `${a.name}, NC homes for sale`}</Link>
              <span>{a.county} Co.</span>
            </li>
          ))}
        </ul>
        <p className="fine">
          North Carolina real estate broker, license <Ph value={SITE.ncLicense} label={PH.ncLicense} />. The Poltrock Team, RE/MAX Mountain Properties, {SITE.officeAddress}, {SITE.officeCityZip}.
        </p>
      </Section>

      <Closer
        title="Let's talk about what you're looking for."
        text="Buying, selling, or just figuring out which side of the state line fits. Same-day replies."
        source="website-about"
        links={[['Homes for sale around Murphy, NC', '/buy/'], ['Sell your mountain home', '/sell/'], ['Things to do around Murphy', '/things-to-do/']]}
      />
    </main>
  );
}
