import Link from 'next/link';
import { SITE } from '../lib/site';

const digits = (s: string | null) => (s ? s.replace(/[^\d+]/g, '') : '');

/** Sticky Call / Text / Email bar on phones. Falls back to the contact page until a number or email is set. */
export function MobileContactBar() {
  const tel = digits(SITE.agentPhone);
  return (
    <nav className="mbar" aria-label="Contact Matt">
      {tel ? <a className="mbar__call" href={`tel:${tel}`}>Call</a> : <Link className="mbar__call" href="/contact/">Call</Link>}
      {tel ? <a className="mbar__text" href={`sms:${tel}`}>Text</a> : <Link className="mbar__text" href="/contact/">Text</Link>}
      {SITE.agentEmail ? <a className="mbar__email" href={`mailto:${SITE.agentEmail}`}>Email</a> : <Link className="mbar__email" href="/contact/#contact">Email</Link>}
    </nav>
  );
}
