import { Eczar, Mukta } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site } from '@/lib/site';
import './globals.css';

const eczar = Eczar({ subsets: ['latin', 'devanagari'], weight: ['500', '600'], variable: '--font-eczar', display: 'swap' });
const mukta = Mukta({ subsets: ['latin', 'devanagari'], weight: ['400', '500', '700'], variable: '--font-mukta', display: 'swap' });

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, near Jageshwar Dham`, template: '%s | Parth Hotel, Jageshwar' },
  description:
    'Rooms from ₹2,499 a night and a Kumaoni vegetarian restaurant at Toli, near Jageshwar Dham in Almora, Uttarakhand. Book directly by phone or WhatsApp.',
  openGraph: { type: 'website', siteName: site.name, locale: 'en_IN' },
};

export const viewport = { themeColor: '#8f1420' };

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Hotel',
  name: site.name,
  alternateName: site.hindiName,
  url: site.url,
  image: `${site.url}/photos/front.jpg`,
  telephone: site.phones[0].tel,
  priceRange: '₹2,499 to ₹3,499',
  checkinTime: '12:00',
  checkoutTime: '10:00',
  hasMap: site.mapsUrl,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    postalCode: site.address.pin,
    addressCountry: 'IN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${eczar.variable} ${mukta.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Analytics />
      </body>
    </html>
  );
}
