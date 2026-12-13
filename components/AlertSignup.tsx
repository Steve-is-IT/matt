'use client';
import { useState } from 'react';
import { SITE } from '../lib/site';
import { sendForm } from '../lib/send';
import { Consent } from './Consent';

const WATCH = ['Everything new', 'Lake homes', 'Cabins & mountain homes', 'Land & acreage', 'Under $350K', 'North Georgia (referral)', 'East Tennessee (referral)'];

/** One-line "new listings by email" signup band. Same delivery as every other form (lib/send.ts). */
export function AlertSignup({ source, title = 'New listings, before the weekend crowd.', text = 'One short email when something new fits. No spam, unsubscribe any time.' }: { source: string; title?: string; text?: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'preview' | 'error'>('idle');
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    const r = await sendForm(form, `New-listing alerts signup (${source})`);
    if (r === 'sent') form.reset();
    setStatus(r);
  };
  return (
    <section className="alerts" aria-labelledby={`${source}-h`}>
      <div className="alerts__copy">
        <span className="alerts__ping" aria-hidden="true" />
        <div>
          <h2 id={`${source}-h`}>{title}</h2>
          <p>{text}</p>
        </div>
      </div>
      <form className="alerts__form" onSubmit={onSubmit}>
        <div className="alerts__row">
          <label className="sr-only" htmlFor={`${source}-email`}>Email</label>
          <input id={`${source}-email`} name="email" type="email" placeholder="Your email" autoComplete="email" required />
          <label className="sr-only" htmlFor={`${source}-watch`}>What to watch</label>
          <select id={`${source}-watch`} name="watching">{WATCH.map((w) => <option key={w}>{w}</option>)}</select>
          <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Signing up…' : 'Get alerts'}</button>
        </div>
        <input type="hidden" name="agent" value="Matt Nicholson" />
        <input type="hidden" name="source" value={source} />
        <Consent id={source} kind="alerts" />
        {SITE.idx.alertsUrl && <a className="alerts__more" href={SITE.idx.alertsUrl} rel="noopener">Want exact filters? Build a saved search with instant alerts →</a>}
        {status === 'sent' && <p className="alerts__status" role="status">You&rsquo;re on the list. Matt will send the first matches soon.</p>}
        {status === 'preview' && <p className="alerts__status" role="status">Preview only: forms aren&rsquo;t switched on yet, so nothing was sent. Text Matt at {SITE.agentPhone}.</p>}
        {status === 'error' && <p className="alerts__status" role="status">That didn&rsquo;t go through. Please text Matt at {SITE.agentPhone}.</p>}
      </form>
    </section>
  );
}
