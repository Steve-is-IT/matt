import Link from 'next/link';
import { PhotoSlot } from './Ph';
import { ContactForm } from './ContactForm';

export function AboutContact() {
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
        <Link href="/sell/" className="about__sell">Selling? Get a free home value →</Link>
      </div>
      <ContactForm source="website-home" listen />
    </section>
  );
}
