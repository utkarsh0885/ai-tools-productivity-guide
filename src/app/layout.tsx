import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { constructMetadata } from '@/lib/seo';
import { generateWebSiteSchema, generateOrganizationSchema } from '@/lib/schema';
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics';

// Google Search Console HTML-tag verification and GA4 are configured with
// environment variables in Vercel (Project → Settings → Environment Variables):
//   NEXT_PUBLIC_GSC_VERIFICATION = content value of Google's meta tag
//   NEXT_PUBLIC_GA_ID            = GA4 Measurement ID (G-XXXXXXXXXX)
const googleSiteVerification = 'gwskAKi0ApNVBCj8DpOS_5klT3P_O1w1JRn5AvpYYTk';
const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION || googleSiteVerification;
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  ...constructMetadata(),
  metadataBase: new URL('https://ai-tools-productivity-guide.vercel.app'),
  ...(gscVerification ? { verification: { google: gscVerification } } : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const websiteSchema = generateWebSiteSchema();
  const organizationSchema = generateOrganizationSchema();

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body>
        <Header />
        <main id="main-content" style={{ flex: 1, paddingBottom: 'var(--space-16)' }}>
          {children}
        </main>
        <Footer />
        {gaId && <GoogleAnalytics measurementId={gaId} />}
      </body>
    </html>
  );
}
