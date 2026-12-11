// Page wording Matt can change in the admin (content/pages/*.json).
import home from '../content/pages/home.json';
import buy from '../content/pages/buy.json';
import sell from '../content/pages/sell.json';
import thingsToDo from '../content/pages/things-to-do.json';
import about from '../content/pages/about.json';
import contact from '../content/pages/contact.json';

export const COPY = { home, buy, sell, thingsToDo, about, contact };

/** Header props for PageHero: eyebrow, title and lede from the admin. */
export const hero = (p: { eyebrow: string; title: string; lede: string }) => ({ eyebrow: p.eyebrow, title: p.title, lede: p.lede || undefined });

/** Split admin text into paragraphs on blank lines. */
export const paragraphs = (s: string | undefined) => (s ?? '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
