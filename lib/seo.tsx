// Search engine setup: page titles and descriptions, canonical URLs, social cards
// and structured data (schema.org JSON-LD).
//
// LAUNCH SWITCH: content/integrations.json → "allowSearchEngines": true (also in the
// owner admin under Integrations). Until then every page is noindex and robots.txt
// blocks crawlers. Set "siteUrl" to the custom domain when it is connected.
import type { Metadata } from 'next';
import settings from '../content/integrations.json';
import { SITE } from './site';

export const SITE_URL = String(settings.siteUrl || 'https://mattnicholson.homes').replace(/\/+$/, '');
export const INDEXABLE = settings.allowSearchEngines === true;

/** Absolute URL for a site path, e.g. abs('/buy/'). */
export const abs = (path: string) => SITE_URL + (path.startsWith('/') ? path : '/' + path);

const OG_IMAGE = { url: abs('/og.jpg'), width: 1200, height: 630, alt: 'Mountain ridges in Western North Carolina: Matt Nicholson, RE/MAX Mountain Properties' };

export function pageMeta({ title, description, path, absoluteTitle }: { title: string; description: string; path: string; absoluteTitle?: boolean }): Metadata {
  const url = abs(path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, title, description, siteName: 'Matt Nicholson, RE/MAX Mountain Properties', locale: 'en_US', images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
  };
}

const digits = (s: string | null) => (s ? '+1-' + s.replace(/\D/g, '').replace(/^(\d{3})(\d{3})(\d{4})$/, '$1-$2-$3') : undefined);

export const AREAS_SERVED = [
  ['Murphy', 'NC'], ['Andrews', 'NC'], ['Marble', 'NC'], ['Hayesville', 'NC'], ['Brasstown', 'NC'], ['Robbinsville', 'NC'],
  ['Blairsville', 'GA'], ['Hiawassee', 'GA'], ['Young Harris', 'GA'], ['Blue Ridge', 'GA'], ['McCaysville', 'GA'],
  ['Copperhill', 'TN'], ['Ducktown', 'TN'],
] as const;

/** The agent and the brokerage, on every page. */
export function agentLd() {
  const m = SITE.officeCityZip.match(/^(.*),\s*([A-Z]{2})\s+(\d{5})/);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'RealEstateAgent',
        '@id': abs('/#agent'),
        name: 'Matt Nicholson, RE/MAX Mountain Properties',
        url: abs('/'),
        image: OG_IMAGE.url,
        telephone: digits(SITE.agentPhone),
        email: SITE.agentEmail ?? undefined,
        priceRange: '$$',
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE.officeAddress ?? undefined,
          addressLocality: m?.[1] ?? 'Murphy',
          addressRegion: m?.[2] ?? 'NC',
          postalCode: m?.[3],
          addressCountry: 'US',
        },
        geo: { '@type': 'GeoCoordinates', latitude: 35.087, longitude: -84.034 },
        areaServed: [
          ...['Cherokee County', 'Clay County', 'Graham County'].map((n) => ({ '@type': 'AdministrativeArea', name: `${n}, North Carolina` })),
          ...AREAS_SERVED.map(([n, st]) => ({ '@type': 'City', name: `${n}, ${st}` })),
        ],
        knowsAbout: ['Mountain homes', 'Cabins', 'Lakefront property', 'Land and acreage', 'Short-term rentals', 'Hiwassee Lake', 'Lake Chatuge'],
        parentOrganization: { '@id': abs('/#firm') },
      },
      {
        '@type': 'RealEstateAgent',
        '@id': abs('/#firm'),
        name: SITE.firmName,
        telephone: digits(SITE.firmPhone),
        address: { '@type': 'PostalAddress', streetAddress: SITE.officeAddress ?? undefined, addressLocality: 'Murphy', addressRegion: 'NC', postalCode: '28906', addressCountry: 'US' },
        department: { '@type': 'Organization', name: SITE.teamName, url: SITE.teamSiteUrl },
      },
      { '@type': 'WebSite', '@id': abs('/#site'), url: abs('/'), name: 'Matt Nicholson Real Estate', publisher: { '@id': abs('/#agent') }, inLanguage: 'en-US' },
    ],
  };
}

export function breadcrumbLd(name: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
      { '@type': 'ListItem', position: 2, name, item: abs(path) },
    ],
  };
}

/** Renders JSON-LD. `<` is escaped so text can never close the script tag. */
export function JsonLd({ data }: { data: unknown }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
