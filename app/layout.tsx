import type { Metadata, Viewport } from 'next';
import { Schibsted_Grotesk, Geist_Mono } from 'next/font/google';
import './globals.css';
import './interior.css';
import { FirmBar } from '../components/FirmBar';
import { Footer } from '../components/Footer';
import { MobileContactBar } from '../components/MobileContactBar';
import { Backdrop } from '../components/Backdrop';
import { SITE_URL, INDEXABLE, agentLd, JsonLd } from '../lib/seo';

const sans = Schibsted_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800', '900'], variable: '--font-sans', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + '/'),
  // Out of search engines until launch: flip "allowSearchEngines" in content/settings.json (see lib/seo.tsx).
  robots: INDEXABLE
    ? { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } }
    : { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  title: { default: 'Murphy, NC Real Estate: Mountain Homes, Cabins & Land | Matt Nicholson', template: '%s | Matt Nicholson, RE/MAX' },
  applicationName: 'Matt Nicholson Real Estate',
  authors: [{ name: 'Matt Nicholson' }],
  formatDetection: { telephone: true, address: true, email: true },
  description:
    'Mountain homes, cabins, lake houses and land in Western North Carolina (Cherokee, Clay and Graham counties), with North Georgia and East Tennessee next door. Matt Nicholson, The Poltrock Team at RE/MAX Mountain Properties.',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#1F2A1C' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <JsonLd data={agentLd()} />
        <Backdrop />
        <div className="page">
          <FirmBar />
          {children}
          <Footer />
          <MobileContactBar />
        </div>
      </body>
    </html>
  );
}
