import Link from 'next/link';

/** Required consent checkbox plus the honeypot field. Shared by every lead form. */
export function Consent({ id, kind = 'contact' }: { id: string; kind?: 'contact' | 'alerts' }) {
  return (
    <>
      <label className="consent" htmlFor={`${id}-consent`}>
        <input id={`${id}-consent`} name="consent" type="checkbox" value="yes" required />
        <span className="consent__box" aria-hidden="true" />
        <span className="consent__text">
          {kind === 'alerts'
            ? <>Email me new listings and occasional market updates. I can unsubscribe any time. </>
            : <>Matt may contact me about this request by email, call or text, including automated texts. Consent isn&rsquo;t a condition of buying or selling. Msg &amp; data rates may apply; reply STOP to opt out. </>}
          <Link href="/privacy/">Privacy policy</Link>
        </span>
      </label>
      <div className="hp" aria-hidden="true">
        <label htmlFor={`${id}-hp`}>Leave this empty</label>
        <input id={`${id}-hp`} name="company_site" type="text" tabIndex={-1} autoComplete="off" />
      </div>
    </>
  );
}
