import type { Metadata, Viewport } from 'next';
import { Schibsted_Grotesk, Geist_Mono } from 'next/font/google';
import './globals.css';
import { FirmBar } from '../components/FirmBar';
import { Footer } from '../components/Footer';
import { MobileContactBar } from '../components/MobileContactBar';

const sans = Schibsted_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800', '900'], variable: '--font-sans', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  // Keep the site out of search engines until it is approved and launched.
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  title: { default: 'Matt Nicholson | RE/MAX Mountain Properties | Murphy, NC Real Estate', template: '%s | Matt Nicholson, RE/MAX Mountain Properties' },
  description:
    'Mountain homes, cabins, lake houses and land in Western North Carolina (Cherokee, Clay and Graham counties), with North Georgia and East Tennessee next door. Matt Nicholson, The Poltrock Team at RE/MAX Mountain Properties.',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#1F2A1C' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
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
