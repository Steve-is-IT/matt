import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd, JsonLd } from '../../lib/seo';
import { PageHero } from '../../components/PageHero';
import { COPY, hero } from '../../lib/copy';
import { Ph } from '../../components/Ph';
import { SITE, PH } from '../../lib/site';
import { Section, Faq, Closer } from '../../components/Blocks';

export const metadata: Metadata = pageMeta({
  title: 'Contact Matt Nicholson | Murphy, NC Real Estate Agent',
  absoluteTitle: true,
  description: 'Call, text or message Matt Nicholson, RE/MAX Mountain Properties in Murphy, NC, about buying or selling a mountain home, cabin, lake house or land. Same-day replies.',
  path: '/contact/',
});

const digits = (s: string | null) => (s ? s.replace(/[^\d+]/g, '') : '');

export default function ContactPage() {
  const tel = digits(SITE.agentPhone);
  const office = digits(SITE.firmPhone);
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`RE/MAX Mountain Properties ${SITE.officeAddress} ${SITE.officeCityZip}`)}`;
  return (
    <main>
      <JsonLd data={breadcrumbLd('Contact', '/contact/')} />
      <PageHero
        {...hero(COPY.contact)}
        actions={[...(tel ? [[`Call ${SITE.agentPhone}`, `tel:${tel}`], ['Text Matt', `sms:${tel}`]] as [string, string][] : []), ['Send a message', '#contact']]}
      />

      <Section id="details" eyebrow="DETAILS" title="Phone, email and office.">
        <dl className="ruled">
          <div><dt>Matt&rsquo;s cell, call or text</dt><dd>{tel ? <a href={`tel:${tel}`}>{SITE.agentPhone}</a> : <Ph value={null} label={PH.agentPhone} />}</dd></div>
          <div><dt>Email</dt><dd>{SITE.agentEmail ? <a href={`mailto:${SITE.agentEmail}`}>{SITE.agentEmail}</a> : <mark className="ph">[AGENT EMAIL]</mark>}</dd></div>
          <div><dt>Office</dt><dd>{office ? <a href={`tel:${office}`}>{SITE.firmPhone}</a> : <Ph value={null} label={PH.firmPhone} />}</dd></div>
          <div><dt>RE/MAX Mountain Properties</dt><dd>{SITE.officeAddress}, {SITE.officeCityZip}<a className="ruled__link" href={map} target="_blank" rel="noopener">Directions ↗</a></dd></div>
          <div><dt>Office hours</dt><dd>{SITE.officeHours ?? <mark className="ph">[OFFICE HOURS]</mark>}</dd></div>
        </dl>
      </Section>

      <Section id="faq" eyebrow="GOOD TO KNOW" title="Before you reach out">
        <Faq
          items={[
            { q: 'How fast will Matt reply?', a: 'The same day, by call, text or email, whichever you prefer. Weekends included.' },
            { q: 'I live out of state. Can you still help?', a: 'Yes. Video tours, digital signatures and remote closings make it straightforward.' },
            { q: 'Can we meet at the office?', a: 'Sure. Call or text ahead so Matt can make sure he is not out at a property.' },
            { q: 'Do you handle Georgia or Tennessee property?', a: 'Matt is licensed in North Carolina and connects you with a trusted agent across the line.' },
          ]}
        />
      </Section>

      <Closer
        title="Send Matt a message."
        text="What you're looking for, your timing, and the best way to reach you."
        source="website-contact"
        listen
        links={[['Homes for sale around Murphy, NC', '/buy/'], ['Free home value', '/sell/'], ['About Matt', '/about/']]}
      />
    </main>
  );
}
