import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/config";
import { LanguageProvider } from "@/components/LanguageContext";
import { EnquiryModalProvider } from "@/components/EnquiryModalContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWidgets } from "@/components/FloatingWidgets";

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.companyName} | Real Estate Builder & Developer in ${SITE_CONFIG.cityState}`,
    template: `%s | ${SITE_CONFIG.companyName}`,
  },
  description: `Trusted real estate builder and developer in ${SITE_CONFIG.cityState}, India. Explore RERA-registered apartments, luxury villas, residential plots, and commercial spaces by Shree Rangam Group.`,
  keywords: [
    "Shree Rangam Group",
    "Real Estate Developer",
    SITE_CONFIG.cityState,
    "RERA Registered Projects",
    "Apartments",
    "Villas",
    "Plots",
  ],
  openGraph: {
    title: `${SITE_CONFIG.companyName} — ${SITE_CONFIG.tagline}`,
    description: `Explore residential and commercial developments by Shree Rangam Group in ${SITE_CONFIG.cityState}, India.`,
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.companyName,
    images: [
      {
        url: "/images/hero-residence.jpg",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.companyName} Residences`,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemaOrg = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: SITE_CONFIG.companyName,
    description: SITE_CONFIG.heroSubtext,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.siteOfficeAddress,
      addressCountry: "IN",
    },
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-slate-800 antialiased">
        {/* Real Estate Schema.org JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />

        {/* Google Analytics Placeholder (set NEXT_PUBLIC_GA_ID in .env.local) */}
        {SITE_CONFIG.analytics.gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${SITE_CONFIG.analytics.gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${SITE_CONFIG.analytics.gaId}');`}
            </Script>
          </>
        )}

        {/* Meta Pixel Placeholder (set NEXT_PUBLIC_META_PIXEL_ID in .env.local) */}
        {SITE_CONFIG.analytics.metaPixelId && (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js'); fbq('init', '${SITE_CONFIG.analytics.metaPixelId}'); fbq('track', 'PageView');`}
          </Script>
        )}

        <LanguageProvider>
          <EnquiryModalProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <FloatingWidgets />
          </EnquiryModalProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
