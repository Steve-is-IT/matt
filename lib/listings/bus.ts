'use client';
import type { ListingQuery } from './types';
import { BASE_PATH } from '../asset';

// Lets the hero search, chips, Town Finder and "What's here" cards drive the listings section.
const EVT = 'mn:listings-query';
export function runListingSearch(q: ListingQuery) {
  window.dispatchEvent(new CustomEvent<ListingQuery>(EVT, { detail: q }));
  document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' });
}
export function onListingSearch(fn: (q: ListingQuery) => void) {
  const h = (e: Event) => fn((e as CustomEvent<ListingQuery>).detail);
  window.addEventListener(EVT, h);
  return () => window.removeEventListener(EVT, h);
}

const MSG = 'mn:contact-prefill';
/** What a button hands to the contact form: the message, and optionally the topic or property address to fill in. */
export type Ask = { message?: string; topic?: string; address?: string };
let listeners = 0;
/** Prefill the contact form on this page, or open the contact page's form with the message when there isn't one. */
export function askMatt(message: string, topic?: string) {
  if (!listeners) {
    openForm('/contact/', { message, topic });
    return;
  }
  window.dispatchEvent(new CustomEvent<Ask>(MSG, { detail: { message, topic } }));
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
}
/** Open another page at its form, filled in. Kept in session storage so names and addresses stay out of the URL. */
export function openForm(path: string, ask: Ask) {
  try { sessionStorage.setItem(MSG, JSON.stringify(ask)); } catch { /* private mode: the form just opens empty */ }
  window.location.href = `${BASE_PATH}${path}#contact`;
}
/** The request left by openForm, once. */
export function takeAsk(): Ask | null {
  try {
    const s = sessionStorage.getItem(MSG);
    sessionStorage.removeItem(MSG);
    return s ? (JSON.parse(s) as Ask) : null;
  } catch { return null; }
}
export function onAskMatt(fn: (a: Ask) => void) {
  const h = (e: Event) => fn((e as CustomEvent<Ask>).detail);
  window.addEventListener(MSG, h);
  listeners++;
  return () => { window.removeEventListener(MSG, h); listeners--; };
}
