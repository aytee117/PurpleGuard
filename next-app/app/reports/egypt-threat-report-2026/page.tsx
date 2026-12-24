import type { Metadata } from "next";
import localFont from "next/font/local";
import { EgyptReportLanding } from "@/components/reports/EgyptReportLanding";
import { breadcrumbJsonLd, egyptReportJsonLd, ogImageUrl } from "@/lib/json-ld";

const plexArabic = localFont({
  src: [
    { path: "../../../src/fonts/ibm-plex-sans-arabic-400.woff2", weight: "400" },
    { path: "../../../src/fonts/ibm-plex-sans-arabic-500.woff2", weight: "500" },
    { path: "../../../src/fonts/ibm-plex-sans-arabic-600.woff2", weight: "600" },
    { path: "../../../src/fonts/ibm-plex-sans-arabic-700.woff2", weight: "700" },
  ],
  display: "swap",
  variable: "--font-plex-arabic",
  preload: false, // the page opens in English; loads when Arabic text shows
  adjustFontFallback: false, // Latin text falls through to IBM Plex Sans
  declarations: [
    { prop: "unicode-range", value: "U+0600-06FF, U+0750-077F, U+0870-08FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE70-FEFC" },
  ],
});

const OG = ogImageUrl({
  title: "Egypt Threat Intelligence Report 2026",
  subtitle: "Ransomware, breaches, and threat-actor activity targeting Egypt, from PurpleGuard's SOC",
  category: "Threat Intelligence",
  color: "purple",
});

const DESCRIPTION =
  "Free Egypt cyber threat report: ransomware, breaches and threat actors targeting Egyptian organizations in 2026, confirmed by PurpleGuard's SOC team.";

export const metadata: Metadata = {
  title: { absolute: "Egypt Threat Intelligence Report 2026 | PurpleGuard" },
  description: DESCRIPTION,
  alternates: { canonical: "https://www.purpleguard.io/reports/egypt-threat-report-2026" },
  openGraph: {
    title: "Egypt Threat Intelligence Report 2026 | PurpleGuard",
    description: "Ransomware, breaches, data leaks and threat-actor activity targeting Egypt, from PurpleGuard's 24/7 SOC.",
    images: [{ url: OG, width: 1200, height: 630, alt: "Egypt Threat Intelligence Report 2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Egypt Threat Intelligence Report 2026 | PurpleGuard",
    description: "Ransomware, breaches, data leaks and threat-actor activity targeting Egypt, from PurpleGuard's 24/7 SOC.",
    images: [OG],
  },
};

export default function EgyptThreatIntelReportPage() {
  const breadcrumbSchema = breadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Egypt Threat Intelligence Report 2026", url: "/reports/egypt-threat-report-2026" },
  ]);

  const reportSchema = egyptReportJsonLd({
    name: "Egypt Threat Intelligence Report 2026",
    description: DESCRIPTION,
    url: "/reports/egypt-threat-report-2026",
  });

  return (
    <div className={plexArabic.variable}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(reportSchema) }} />
      <EgyptReportLanding />
    </div>
  );
}
