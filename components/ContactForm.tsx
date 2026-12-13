'use client';
import { useEffect, useRef, useState } from 'react';
import { onAskMatt } from '../lib/listings/bus';
import { SITE } from '../lib/site';
import { sendForm } from '../lib/send';
import { Consent } from './Consent';

type Props = {
  heading?: string;
  placeholder?: string;
  source: string; // tells the CRM which page/form the lead came from
  mode?: 'message' | 'value';
  listen?: boolean; // accept "Ask Matt" prefills from listings on the same page
  initialMessage?: string;
  className?: string;
  topics?: string[]; // optional "I'd like…" choices, sent as `topic`
};

/** Lead form. Sends through lib/send.ts; until a form key or webhook is set it says plainly that nothing was sent. */
export function ContactForm({ heading = 'Send Matt a message', placeholder = 'What are you looking for?', source, mode = 'message', listen, initialMessage, className = 'contact', topics }: Props) {
  const msgRef = useRef<HTMLTextAreaElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'preview' | 'error'>('idle');
  useEffect(() => {
    const m = new URLSearchParams(window.location.search).get('msg');
    if (listen && m && msgRef.current && !msgRef.current.value) msgRef.current.value = m.slice(0, 500);
  }, [listen]);
  useEffect(() => {
    if (!listen) return;
    return onAskMatt((m) => {
      if (msgRef.current) {
        msgRef.current.value = m;
        setTimeout(() => document.getElementById('c-name')?.focus({ preventScroll: true }), 500);
      }
    });
  }, [listen]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    const r = await sendForm(form, `${heading} (${source})`);
    if (r === 'sent') form.reset();
    setStatus(r);
  };

  return (
    <form className={className} id="contact" onSubmit={submit}>
      <h3>{heading}</h3>
      <label className="sr-only" htmlFor="c-name">Name</label>
      <input id="c-name" name="name" type="text" placeholder="Name" autoComplete="name" required />
      <label className="sr-only" htmlFor="c-contact">Email or phone</label>
      <input id="c-contact" name="contact" type="text" placeholder="Email or phone" autoComplete="email" required />
      {mode === 'value' && (
        <>
          <label className="sr-only" htmlFor="c-address">Property address</label>
          <input id="c-address" name="address" type="text" placeholder="Property address" autoComplete="street-address" required />
        </>
      )}
      {topics && topics.length > 0 && (
        <>
          <label className="sr-only" htmlFor="c-topic">What can Matt help with?</label>
          <select id="c-topic" name="topic" defaultValue={topics[0]}>{topics.map((t) => <option key={t}>{t}</option>)}</select>
        </>
      )}
      <label className="sr-only" htmlFor="c-msg">Message</label>
      <textarea ref={msgRef} id="c-msg" name="message" rows={3} placeholder={placeholder} defaultValue={initialMessage} />
      <input type="hidden" name="agent" value="Matt Nicholson" />
      <input type="hidden" name="source" value={source} />
      <Consent id={source} />
      <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : mode === 'value' ? 'Request my home value' : 'Send'}</button>
      {status === 'sent' && <p className="contact__status" role="status">Thanks. Matt will be in touch today.</p>}
      {status === 'preview' && <p className="contact__status" role="status">Preview only: forms aren&rsquo;t switched on yet, so nothing was sent. Call or text Matt at {SITE.agentPhone}.</p>}
      {status === 'error' && <p className="contact__status" role="status">That didn&rsquo;t go through. Please call or text Matt instead.</p>}
    </form>
  );
}
