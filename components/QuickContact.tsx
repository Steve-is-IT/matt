import Link from 'next/link';
import { SITE, PH } from '../lib/site';
import { Ph, PhotoSlot } from './Ph';
import { COPY } from '../lib/copy';
import { asset } from '../lib/asset';

const digits = (s: string | null) => (s ? s.replace(/[^\d+]/g, '') : '');

/** Header card: Matt's photo and one-tap call / text / email. */
export function QuickContact() {
  const tel = digits(SITE.agentPhone);
  return (
    <div className="qcard">
      <div className="qcard__photo">{COPY.about.headshot ? <img src={asset(COPY.about.headshot)} alt="Matt Nicholson" /> : <PhotoSlot label="Headshot of Matt" />}</div>
      <div className="qcard__body">
        <span className="qcard__name">Matt Nicholson</span>
        <span className="qcard__role">Broker · The Poltrock Team<br />RE/MAX Mountain Properties</span>
        <span className="qcard__phone">{tel ? <a href={`tel:${tel}`}>{SITE.agentPhone}</a> : <Ph value={null} label={PH.agentPhone} />}</span>
        <div className="qcard__btns">
          {tel && <a className="btn btn--orange" href={`tel:${tel}`}>Call</a>}
          {tel && <a className="btn btn--line" href={`sms:${tel}`}>Text</a>}
          {SITE.agentEmail ? <a className="btn btn--line" href={`mailto:${SITE.agentEmail}`}>Email</a> : <Link className="btn btn--line" href="/contact/">Email</Link>}
        </div>
        <span className="qcard__note">Same-day replies, including weekends.</span>
      </div>
    </div>
  );
}
