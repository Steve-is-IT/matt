import { SITE, PH } from '../lib/site';
import { Ph } from './Ph';

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__lockup">
          <span>Matt Nicholson</span>
          <span className="footer__rule" aria-hidden="true" />
          <span>RE/MAX Mountain Properties</span>
        </div>
        {/* Official artwork only: RE/MAX logo, Equal Housing Opportunity, REALTOR® */}
        <span className="footer__logos">
          <mark className="ph">[RE/MAX LOGO]</mark> · <mark className="ph">[EHO]</mark> · <mark className="ph">[REALTOR®]</mark>
        </span>
      </div>
      <p>
        Matt Nicholson, Broker, NC License <Ph value={SITE.ncLicense} label={PH.ncLicense} /> · <Ph value={SITE.agentPhone} label={PH.agentPhone} />. The
        Poltrock Team at RE/MAX Mountain Properties, <Ph value={SITE.officeAddress} label={PH.officeAddress} />, {SITE.officeCityZip} · Office{' '}
        <Ph value={SITE.firmPhone} label={PH.firmPhone} />. Each office independently owned and operated. Licensed in North Carolina; Georgia and Tennessee
        buyers are served through referral partners. Some or all listings may not belong to this firm. Equal Housing Opportunity. Map and illustrations are
        schematic. <a href={SITE.privacyUrl}>Privacy</a> · <a href={SITE.teamSiteUrl}>The Poltrock Team</a>
      </p>
    </footer>
  );
}
