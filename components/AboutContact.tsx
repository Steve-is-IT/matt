import Link from 'next/link';
import { PhotoSlot } from './Ph';
import { COPY } from '../lib/copy';
import { asset } from '../lib/asset';
import { ContactForm } from './ContactForm';

export function AboutContact() {
  return (
    <section className="about" id="about" aria-labelledby="about-h">
      <div className="about__photo">{COPY.about.photo ? <img src={asset(COPY.about.photo)} alt="Matt Nicholson, real estate broker in Murphy, NC" loading="lazy" /> : <PhotoSlot label="Matt outdoors: an overlook, a dock, a porch" />}</div>
      <div className="about__bio">
        <span className="eyebrow eyebrow--brown">ABOUT MATT</span>
        <h2 id="about-h">Based in Murphy. Out on the roads most days.</h2>
        <p>
          I&rsquo;m Matt Nicholson, a broker on The Poltrock Team at RE/MAX Mountain Properties. I&rsquo;ll pull the plat, walk the land with you, survey in
          hand, and find the well head. Call or text and you get me.
        </p>
        <Link href="/sell/#contact" className="about__sell">Selling? Get a free home value →</Link>
      </div>
      <ContactForm source="website-home" listen />
    </section>
  );
}
