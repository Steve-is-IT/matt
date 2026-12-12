import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd, JsonLd } from '../../lib/seo';
import { PageHero } from '../../components/PageHero';
import { COPY, hero } from '../../lib/copy';
import { ContactForm } from '../../components/ContactForm';
import { Ph } from '../../components/Ph';
import { SITE, PH } from '../../lib/site';
import { Section, Steps, Faq } from '../../components/Blocks';

export const metadata: Metadata = pageMeta({ title: 'Contact Matt Nicholson | Murphy, NC Real Estate, RE/MAX Mountain Properties', absoluteTitle: true, description: 'Call, text or message Matt Nicholson about buying or selling a mountain home, cabin, lake house or land in Murphy, NC and nearby North Georgia and East Tennessee. Same-day replies.', path: '/contact/' });

const digits = (s: string | null) => (s ? s.replace(/[^\d+]/g, '') : '');

export default function ContactPage() {
  const tel = digits(SITE.agentPhone);
  const office = digits(SITE.firmPhone);
  return (
    <main>
      <JsonLd data={breadcrumbLd('Contact', '/contact/')} />
      <PageHero
        {...hero(COPY.contact)}
        aside={<ContactForm source="website-contact" listen className="contact contact--card contact--hero" />}
      >
        <div className="qlinks">
          {tel && <a className="btn btn--orange" href={`tel:${tel}`}>Call {SITE.agentPhone}</a>}
          {tel && <a className="btn btn--line" href={`sms:${tel}`}>Text Matt</a>}
        </div>
      </PageHero>
      <Section eyebrow="DETAILS" title="Phone, email and office">
        <div className="contactgrid">
          <dl className="facts facts--stack facts--2">
            <div><dt>MATT&rsquo;S CELL (CALL OR TEXT)</dt><dd>{tel ? <a href={`tel:${tel}`}>{SITE.agentPhone}</a> : <Ph value={null} label={PH.agentPhone} />}</dd></div>
            <div><dt>OFFICE</dt><dd>{office ? <a href={`tel:${office}`}>{SITE.firmPhone}</a> : <Ph value={null} label={PH.firmPhone} />}</dd></div>
            <div><dt>EMAIL</dt><dd>{SITE.agentEmail ? <a href={`mailto:${SITE.agentEmail}`}>{SITE.agentEmail}</a> : <mark className="ph">[AGENT EMAIL]</mark>}</dd></div>
          </dl>
          <div className="officecard">
            <span className="eyebrow eyebrow--brown">THE OFFICE</span>
            <h3>RE/MAX Mountain Properties</h3>
            <p>{SITE.officeAddress}<br />{SITE.officeCityZip}</p>
            <p className="officecard__hours">Office hours: {SITE.officeHours ?? <mark className="ph">[OFFICE HOURS]</mark>}</p>
            <a className="btn btn--line" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`RE/MAX Mountain Properties ${SITE.officeAddress} ${SITE.officeCityZip}`)}`}>Get directions →</a>
          </div>
        </div>
      </Section>
      <Section tone="card" eyebrow="WHAT HAPPENS NEXT" title="After you reach out">
        <Steps
          items={[
            { title: 'Matt replies the same day', text: 'By call, text or email, whichever you prefer.' },
            { title: 'A quick conversation', text: 'What you want, your timing, and any questions about the area or the process.' },
            { title: 'A plan', text: 'Listings that fit, a home value, or a showing schedule. No pressure either way.' },
          ]}
        />
      </Section>
      <Section eyebrow="QUESTIONS" title="Good to know">
        <Faq
          items={[
            { q: 'Do you work weekends?', a: 'Yes. Showings and calls on weekends are common here, especially for out-of-town buyers.' },
            { q: 'Can we meet at the office?', a: 'Sure. Call or text ahead so Matt can make sure he is not out at a property.' },
            { q: 'I live out of state. Can you still help?', a: 'Absolutely. Video tours, digital signatures and remote closings make it straightforward.' },
            { q: 'Georgia or Tennessee property?', a: 'Matt is licensed in North Carolina and will connect you with a trusted agent across the line.' },
          ]}
        />
      </Section>
    </main>
  );
}
