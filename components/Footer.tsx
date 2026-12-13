import Link from 'next/link';
import { SITE, PH } from '../lib/site';
import { Ph } from './Ph';
import { NAV } from '../lib/nav';
import { POSTS } from '../lib/posts';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__id">
        <div className="footer__lockup">
          <span>Matt Nicholson</span>
          <span className="footer__rule" aria-hidden="true" />
          <span>RE/MAX Mountain Properties</span>
        </div>
        {SITE.slogan && <span className="footer__slogan">{SITE.slogan}</span>}
        </div>
        {/* Official artwork only: RE/MAX logo, Equal Housing Opportunity, REALTOR® */}
        <span className="footer__logos">
          <mark className="ph">[RE/MAX LOGO]</mark> · <mark className="ph">[EHO]</mark> · <mark className="ph">[REALTOR®]</mark>
        </span>
      </div>
      <nav className="footer__nav" aria-label="Footer">
        <Link href="/">Home</Link>
        {NAV.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        {POSTS.length > 0 && <Link href="/blog/">Blog</Link>}
        <Link href="/second-homes/">Second homes &amp; rentals</Link>
        <Link href="/compare/">Compare NC, GA &amp; TN</Link>
        <Link href="/contact/">Contact</Link>
        <Link href="/privacy/">Privacy</Link>
      </nav>
      <p>
        Matt Nicholson, Broker, NC License <Ph value={SITE.ncLicense} label={PH.ncLicense} /> · <Ph value={SITE.agentPhone} label={PH.agentPhone} />. The
        Poltrock Team at RE/MAX Mountain Properties, <Ph value={SITE.officeAddress} label={PH.officeAddress} />, {SITE.officeCityZip} · Office{' '}
        <Ph value={SITE.firmPhone} label={PH.firmPhone} />. Each office independently owned and operated. Licensed in North Carolina only; Georgia and Tennessee
        clients are referred to agents licensed in those states. Some or all listings may not belong to this firm. Equal Housing Opportunity. Map and illustrations are
        schematic. <Link href="/privacy/">Privacy</Link> · <a href={SITE.teamSiteUrl}>The Poltrock Team</a>
      </p>
    </footer>
  );
}
