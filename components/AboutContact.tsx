'use client';
import { useEffect, useRef, useState } from 'react';
import { onAskMatt } from '../lib/listings/bus';
import { SITE } from '../lib/site';
import { PhotoSlot } from './Ph';

export function AboutContact() {
  const msgRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => onAskMatt((m) => { if (msgRef.current) { msgRef.current.value = m; setTimeout(() => document.getElementById('c-name')?.focus({ preventScroll: true }), 500); } }), []);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'preview' | 'error'>('idle');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!SITE.leadEndpoint) {
      setStatus('preview');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(SITE.leadEndpoint, { method: 'POST', body: new FormData(form) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="about" id="about" aria-labelledby="about-h">
      <div className="about__photo"><PhotoSlot label="Matt outdoors: an overlook, a dock, a porch" /></div>
      <div className="about__bio">
        <span className="eyebrow eyebrow--brown">ABOUT MATT</span>
        <h2 id="about-h">Based in Murphy. Out on the roads most days.</h2>
        <p>
          I&rsquo;m Matt Nicholson, a broker on The Poltrock Team at RE/MAX Mountain Properties. I&rsquo;ll pull the plat, walk the property line, and find
          the well head with you, and you&rsquo;ll hear back from me the same day.
        </p>
        <a href="#contact" className="about__sell" onClick={() => { if (msgRef.current && !msgRef.current.value) msgRef.current.value = "I'd like a home value estimate for my property."; }}>Selling? Request a home value →</a>
      </div>
      <form className="contact" id="contact" onSubmit={submit}>
        <h3>Send Matt a message</h3>
        <label className="sr-only" htmlFor="c-name">Name</label>
        <input id="c-name" name="name" type="text" placeholder="Name" autoComplete="name" required />
        <label className="sr-only" htmlFor="c-contact">Email or phone</label>
        <input id="c-contact" name="contact" type="text" placeholder="Email or phone" autoComplete="email" required />
        <label className="sr-only" htmlFor="c-msg">Message</label>
        <textarea ref={msgRef} id="c-msg" name="message" rows={3} placeholder="What are you looking for?" />
        <input type="hidden" name="agent" value="Matt Nicholson" />
        <input type="hidden" name="source" value="website-home" />
        <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send'}</button>
        {status === 'sent' && <p className="contact__status" role="status">Thanks. Matt will be in touch today.</p>}
        {status === 'preview' && <p className="contact__status" role="status">Preview only: this form isn&rsquo;t connected to Lofty yet, so nothing was sent.</p>}
        {status === 'error' && <p className="contact__status" role="status">That didn&rsquo;t go through. Please call or text Matt instead.</p>}
        <p className="contact__tcpa">By sending, you agree to be contacted by email, call, or text. Message and data rates may apply. Reply STOP to opt out.</p>
      </form>
    </section>
  );
}
