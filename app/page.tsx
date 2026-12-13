import type { Metadata } from 'next';
import { pageMeta } from '../lib/seo';
import { buildMap } from '../lib/geo';
import { RIDGES } from '../lib/scene';
import { Hero } from '../components/Hero';
import { TownFinder } from '../components/TownFinder';
import { WhatsHere } from '../components/WhatsHere';
import { Listings } from '../components/Listings';
import { CompareStates } from '../components/CompareStates';
import { IdxWidget } from '../components/IdxWidget';
import { AlertSignup } from '../components/AlertSignup';
import { AboutContact } from '../components/AboutContact';

export const metadata: Metadata = pageMeta({
  title: 'Murphy, NC Real Estate: Mountain Homes, Cabins, Lake Houses & Land | Matt Nicholson',
  description:
    'Mountain homes, cabins, lake houses and land for sale in Murphy, Andrews, Hayesville and Robbinsville, NC, with North Georgia and East Tennessee next door. Matt Nicholson, The Poltrock Team at RE/MAX Mountain Properties.',
  path: '/',
  absoluteTitle: true,
});

export default function HomePage() {
  const geo = buildMap();
  return (
    <>
      <main>
        <Hero ridges={RIDGES} />
        <TownFinder geo={geo} />
        <WhatsHere />
        <Listings />
        <IdxWidget />
        <AlertSignup source="website-home-alerts" />
        <CompareStates />
        <AboutContact />
      </main>
    </>
  );
}
