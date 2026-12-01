import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { AppProvider } from "@/components/providers/app-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://manju1303.github.io/AVP-NABH";
const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION;
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AVP DigiCare Consulting Services | Healthcare Consulting & HealthTech",
    template: "%s | AVP DigiCare",
  },
  description:
    "Advancing healthcare through quality, technology, and expertise. NABH accreditation guidance, hospital management, insurance empanelment, HealthTech, and specialist second opinions.",
  keywords: [
    "AVP DigiCare",
    "NABH Consultancy",
    "Hospital Accreditation Support",
    "Hospital Management Consulting",
    "Insurance and TPA Empanelment",
    "Healthcare IT Solutions",
    "Healthcare Digital Marketing",
    "Medical Second Opinion",
  ],
  openGraph: {
    type: "website",
    siteName: "AVP DigiCare Consulting Services",
    title: "AVP DigiCare | Advancing Healthcare Through Quality, Technology & Expertise.",
    description:
      "Empowering hospitals and healthcare providers with accreditation guidance, operational excellence, insurance support, and intelligent healthcare technology.",
    url: siteUrl,
  },
  ...(gscVerification ? { verification: { google: gscVerification } } : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "AVP DigiCare Consulting Services",
    description:
      "Healthcare consulting, NABH accreditation guidance, hospital management, insurance & TPA empanelment, healthcare IT solutions, and specialist second opinions.",
    email: "avpdigicare@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kavindapadi, Bhavani Taluk, Erode District",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-surface text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        )}
        <AppProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFab />
        </AppProvider>
      </body>
    </html>
  );
}
