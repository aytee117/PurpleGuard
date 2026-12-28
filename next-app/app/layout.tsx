import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navigation from "@/components/Navigation";

// Font files live in src/fonts, so builds do not download them from Google.
const plexSans = localFont({
  src: "../src/fonts/ibm-plex-sans.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-plex-sans",
});

const spaceGrotesk = localFont({
  src: "../src/fonts/space-grotesk.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-space-grotesk",
});

const jetbrainsMono = localFont({
  src: "../src/fonts/jetbrains-mono.woff2",
  weight: "100 800",
  display: "swap",
  variable: "--font-mono-jetbrains",
});
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Analytics from "@/components/Analytics";
import { VisitSource } from "@/components/VisitSource";
import CookieConsent from "@/components/CookieConsent";
import { Toaster } from "@/components/ui/toaster";
import { siteGraphJsonLd } from "@/lib/json-ld";

const OG_IMAGE = "/api/og?title=PurpleGuard%20MSSP&subtitle=Managed%20Security%20Services%20%E2%80%94%20UAE%2C%20Egypt%20%26%20KSA&category=MSSP&color=purple";

export const metadata: Metadata = {
  title: {
    default: "PurpleGuard — Managed Security Services UAE & Egypt | MSSP",
    template: "%s | PurpleGuard",
  },
  description:
    "Managed SOC, penetration testing, digital risk protection and managed security infrastructure for organisations in the UAE, Egypt and Saudi Arabia.",
  metadataBase: new URL("https://www.purpleguard.io"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.purpleguard.io",
    siteName: "PurpleGuard",
    title: "PurpleGuard — Managed Security Services UAE & Egypt | MSSP",
    description:
      "Managed SOC, penetration testing, digital risk protection and managed security infrastructure for the UAE, Egypt and Saudi Arabia.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "PurpleGuard — Managed Security Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PurpleGuard — Managed Security Services UAE & Egypt",
    description:
      "Managed security services for the UAE, Egypt and Saudi Arabia.",
    images: [OG_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plexSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        {/* Ahrefs Web Analytics: no cookies. Live site only, so previews are not counted. The key is public. */}
        {process.env.VERCEL_ENV === "production" && (
          <script src="https://analytics.ahrefs.com/analytics.js" data-key="E2vvwbwo1+IGcxfNKdMK/w" async />
        )}
      </head>
      <body>
        <Analytics />
        <VisitSource />
        <Navigation />
        {children}
        <Footer />
        <WhatsAppButton />
        <CookieConsent />
        <Toaster />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraphJsonLd()) }}
        />
      </body>
    </html>
  );
}
