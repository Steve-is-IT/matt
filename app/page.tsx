import { buildMap } from '../lib/geo';
import { RIDGES } from '../lib/scene';
import { Hero } from '../components/Hero';
import { TownFinder } from '../components/TownFinder';
import { WhatsHere } from '../components/WhatsHere';
import { Listings } from '../components/Listings';
import { CompareStates } from '../components/CompareStates';
import { AboutContact } from '../components/AboutContact';

export default function HomePage() {
  const geo = buildMap();
  return (
    <>
      <main>
        <Hero ridges={RIDGES} />
        <TownFinder geo={geo} />
        <WhatsHere />
        <Listings />
        <CompareStates />
        <AboutContact />
      </main>
    </>
  );
}
