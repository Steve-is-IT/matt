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
let listeners = 0;
/** Prefill the contact form on this page, or open the contact page with the message when there isn't one. */
export function askMatt(message: string) {
  if (!listeners) {
    window.location.href = `${BASE_PATH}/contact/?msg=${encodeURIComponent(message)}`;
    return;
  }
  window.dispatchEvent(new CustomEvent<string>(MSG, { detail: message }));
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
}
export function onAskMatt(fn: (m: string) => void) {
  const h = (e: Event) => fn((e as CustomEvent<string>).detail);
  window.addEventListener(MSG, h);
  listeners++;
  return () => { window.removeEventListener(MSG, h); listeners--; };
}
