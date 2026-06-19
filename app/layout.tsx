import './globals.css';
import type { Metadata, Viewport } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';
import ExitIntentPopup from '@/components/ExitIntentPopup';
import AnalyticsScripts from '@/components/AnalyticsScripts';
import Providers from '@/components/Providers';
import { SITE } from '@/lib/siteConfig';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — Insurance & Loan Solutions in India`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    'Mediclaim Insurance', 'Health Insurance', 'Personal Loan', 'Business Loan',
    'Car Loan', 'Vehicle Loan', 'Used Car Loan', 'Loan Consultant India', 'Wecare Finserv',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — Insurance & Loan Solutions`,
    description: SITE.description,
  },
  twitter: { card: 'summary_large_image', title: SITE.name, description: SITE.description },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE.url },
};

export const viewport: Viewport = {
  themeColor: '#1d4ed8',
  width: 'device-width',
  initialScale: 1,
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'FinancialService',
  name: SITE.name,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.state,
    postalCode: SITE.address.pincode,
    addressCountry: SITE.address.country,
  },
  sameAs: [SITE.social.facebook, SITE.social.instagram, SITE.social.linkedin, SITE.social.twitter],
  areaServed: 'IN',
  description: SITE.description,
  serviceType: ['Mediclaim Insurance', 'Health Insurance', 'Personal Loan', 'Business Loan', 'Car Loan', 'Vehicle Loan', 'Used Car Loan'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      </head>
      <body>
        <AnalyticsScripts />
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingButtons />
          <ExitIntentPopup />
        </Providers>
      </body>
    </html>
  );
}
