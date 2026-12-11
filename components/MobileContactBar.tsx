import { SITE } from '../lib/site';

const digits = (s: string | null) => (s ? s.replace(/[^\d+]/g, '') : '');

/** Sticky Call / Text / Email bar on phones. Falls back to the contact form until numbers are set. */
export function MobileContactBar() {
  const tel = digits(SITE.agentPhone);
  return (
    <nav className="mbar" aria-label="Contact Matt">
      <a className="mbar__call" href={tel ? `tel:${tel}` : '#contact'}>Call</a>
      <a className="mbar__text" href={tel ? `sms:${tel}` : '#contact'}>Text</a>
      <a className="mbar__email" href={SITE.agentEmail ? `mailto:${SITE.agentEmail}` : '#contact'}>Email</a>
    </nav>
  );
}
