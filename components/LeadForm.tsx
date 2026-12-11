'use client';
import { useState } from 'react';
import Link from 'next/link';
import { SITE } from '../lib/site';
import type { Field } from '../lib/leadFields';

type Props = { heading: string; text?: string; fields: Field[]; source: string; submit: string; done?: string; tone?: 'light' | 'dark' };

/** Short lead form (alerts, showings, guide requests). Posts to SITE.leadEndpoint once it is set. */
export function LeadForm({ heading, text, fields, source, submit, done = 'Thanks. Matt will be in touch today.', tone = 'light' }: Props) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'preview' | 'error'>('idle');
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!SITE.leadEndpoint) { setStatus('preview'); return; }
    setStatus('sending');
    try {
      const res = await fetch(SITE.leadEndpoint, { method: 'POST', body: new FormData(form) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch { setStatus('error'); }
  };
  const id = (n: string) => `${source}-${n}`;
  return (
    <form className={`lform lform--${tone}`} onSubmit={onSubmit}>
      <h3>{heading}</h3>
      {text && <p className="lform__text">{text}</p>}
      <div className="lform__grid">
        {fields.map((f) => (
          <label key={f.name} className={`lform__f ${'half' in f && f.half ? 'lform__f--half' : ''}`} htmlFor={id(f.name)}>
            <span>{f.label}</span>
            {f.type === 'select' ? (
              <select id={id(f.name)} name={f.name}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
            ) : f.type === 'textarea' ? (
              <textarea id={id(f.name)} name={f.name} rows={f.rows ?? 3} />
            ) : (
              <input id={id(f.name)} name={f.name} type={f.type ?? 'text'} required={f.required} autoComplete={f.autoComplete} />
            )}
          </label>
        ))}
      </div>
      <input type="hidden" name="agent" value="Matt Nicholson" />
      <input type="hidden" name="source" value={source} />
      <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : submit}</button>
      {status === 'sent' && <p className="lform__status" role="status">{done}</p>}
      {status === 'preview' && <p className="lform__status" role="status">Preview only: this form isn&rsquo;t connected to Lofty yet, so nothing was sent.</p>}
      {status === 'error' && <p className="lform__status" role="status">That didn&rsquo;t go through. Please call or text Matt instead.</p>}
      <p className="lform__tcpa">
        By sending, you agree to be contacted by email, call, or text. Message and data rates may apply. Reply STOP to opt out. See our <Link href="/privacy/">privacy policy</Link>.
      </p>
    </form>
  );
}

