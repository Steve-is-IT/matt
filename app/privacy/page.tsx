import type { Metadata } from 'next';
import { pageMeta, breadcrumbLd, JsonLd } from '../../lib/seo';
import { PageNav } from '../../components/PageNav';
import { SITE } from '../../lib/site';

export const metadata: Metadata = pageMeta({ title: 'Privacy Policy', description: 'How Matt Nicholson and RE/MAX Mountain Properties collect and use the information you send through this website.', path: '/privacy/' });

export default function PrivacyPage() {
  return (
    <main>
      <JsonLd data={breadcrumbLd('Privacy', '/privacy/')} />
      <PageNav />
      <article className="prose prose--top">
        <h1>Privacy policy</h1>
        <p className="prose__date">Last updated December 2026.</p>
        <p><mark className="ph">[DRAFT: to be reviewed by the broker-in-charge before launch]</mark></p>
        <h2>Who we are</h2>
        <p>
          This website is operated for Matt Nicholson, a broker with The Poltrock Team at {SITE.firmName}, {SITE.officeAddress}, {SITE.officeCityZip}.
          Each RE/MAX office is independently owned and operated.
        </p>
        <h2>What we collect</h2>
        <p>
          When you fill out a form, we collect what you enter: usually your name, email or phone number, a property address, and your message. We also note which page
          the form was on. Like most websites, our hosting provider may log basic technical data such as your IP address and browser type.
        </p>
        <h2>How we use it</h2>
        <p>
          We use your information to answer your question, send listings or a home value you asked for, and follow up about your real estate needs. Your information is
          delivered to Matt by email through a form service (Web3Forms) and stored in our customer relationship management (CRM) system, Lofty, which The Poltrock Team uses to manage contacts.
        </p>
        <h2>Listing alerts and emails</h2>
        <p>
          If you sign up for new-listing alerts, we email you listings that match what you asked for and occasional market updates. Every email has a way to unsubscribe, or just reply and ask us to stop.
        </p>
        <h2>Calls and text messages</h2>
        <p>
          If you give us your phone number, you agree that Matt or The Poltrock Team may contact you by call or text about your inquiry, including by automated means.
          Consent is not a condition of buying or selling property. Message and data rates may apply, and message frequency varies. Reply <strong>STOP</strong> to
          stop texts at any time, or <strong>HELP</strong> for help.
        </p>
        <h2>Who we share it with</h2>
        <p>
          We do not sell your personal information, and we do not share your phone number or text-message consent with third parties for their own marketing. We may
          share information with service providers who help us run the site and CRM, with other professionals you ask us to connect you with (such as a lender,
          attorney or a referral agent in Georgia or Tennessee), or when required by law.
        </p>
        <h2>Your choices</h2>
        <p>
          You can ask us to update or delete your information, or stop contacting you, at any time by calling {SITE.agentPhone ?? 'Matt'} or the office at{' '}
          {SITE.firmPhone ?? 'the office number'}.
        </p>
        <h2>Listing data</h2>
        <p>Listing information is provided by the MLS through IDX and is deemed reliable but not guaranteed. Some or all listings may not belong to this firm.</p>
      </article>
    </main>
  );
}
