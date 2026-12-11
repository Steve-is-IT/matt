import type { Metadata } from 'next';
import { PageHero } from '../../components/PageHero';
import { ContactForm } from '../../components/ContactForm';
import { Ph } from '../../components/Ph';
import { SITE, PH } from '../../lib/site';

export const metadata: Metadata = { title: 'Contact Matt' };

const digits = (s: string | null) => (s ? s.replace(/[^\d+]/g, '') : '');

export default function ContactPage() {
  const tel = digits(SITE.agentPhone);
  const office = digits(SITE.firmPhone);
  return (
    <main>
      <PageHero eyebrow="CONTACT" title="Call, text, or send a note." lede="Matt answers the same day. If you're out of town, a quick video tour can save you a trip." />
      <section className="split" aria-label="Contact details and form">
        <div className="split__copy">
          <dl className="facts facts--stack">
            <div><dt>MATT&rsquo;S CELL (CALL OR TEXT)</dt><dd>{tel ? <a href={`tel:${tel}`}>{SITE.agentPhone}</a> : <Ph value={null} label={PH.agentPhone} />}</dd></div>
            <div><dt>OFFICE</dt><dd>{office ? <a href={`tel:${office}`}>{SITE.firmPhone}</a> : <Ph value={null} label={PH.firmPhone} />}</dd></div>
            <div><dt>EMAIL</dt><dd>{SITE.agentEmail ? <a href={`mailto:${SITE.agentEmail}`}>{SITE.agentEmail}</a> : <mark className="ph">[AGENT EMAIL]</mark>}</dd></div>
            <div><dt>OFFICE ADDRESS</dt><dd>The Poltrock Team, RE/MAX Mountain Properties<br />{SITE.officeAddress}<br />{SITE.officeCityZip}</dd></div>
          </dl>
        </div>
        <ContactForm source="website-contact" className="contact contact--card" />
      </section>
    </main>
  );
}
