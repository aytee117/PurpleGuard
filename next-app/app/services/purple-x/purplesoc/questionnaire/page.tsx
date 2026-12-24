import type { Metadata } from "next";
import localFont from "next/font/local";
import { breadcrumbJsonLd, ogImageUrl } from "@/lib/json-ld";
import QuestionnaireClient from "./QuestionnaireClient";
import "./questionnaire.css";

const OG = ogImageUrl({
  title: "PurpleSOC Discovery Questionnaire",
  subtitle: "Size your SOC in 5 minutes — LDS, EPS, storage & pricing.",
  category: "PurpleSOC",
  color: "purple",
});

const syne = localFont({
  src: "../../../../../src/fonts/syne.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-syne",
});

const dmSans = localFont({
  src: "../../../../../src/fonts/dm-sans.woff2",
  weight: "400 500",
  display: "swap",
  variable: "--font-dm-sans",
});

const dmMono = localFont({
  src: "../../../../../src/fonts/dm-mono.woff2",
  weight: "500",
  display: "swap",
  variable: "--font-dm-mono",
});

export const metadata: Metadata = {
  title: "PurpleSOC Discovery Questionnaire — Size Your SOC | PurpleGuard",
  description:
    "Interactive SOC sizing tool. Calculate your LDS, EPS, storage, and indicative monthly/annual pricing across all sites — Managed, Co-Managed, or Self-Managed.",
  alternates: {
    canonical:
      "https://www.purpleguard.io/services/purple-x/purplesoc/questionnaire",
  },
  openGraph: {
    title: "PurpleSOC Discovery Questionnaire — PurpleGuard",
    description:
      "Size your SOC in 5 minutes. LDS, EPS, storage, and indicative pricing.",
    url: "https://www.purpleguard.io/services/purple-x/purplesoc/questionnaire",
    images: [{ url: OG, width: 1200, height: 630, alt: "PurpleSOC Discovery Questionnaire" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PurpleSOC Discovery Questionnaire — PurpleGuard",
    description: "Size your SOC in 5 minutes.",
    images: [OG],
  },
};

export default function QuestionnairePage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Purple X", url: "/services/purple-x" },
    { name: "PurpleSOC", url: "/services/purple-x/purplesoc" },
    {
      name: "Discovery Questionnaire",
      url: "/services/purple-x/purplesoc/questionnaire",
    },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <div className={`${syne.variable} ${dmSans.variable} ${dmMono.variable}`}>
        <QuestionnaireClient />
      </div>
    </>
  );
}
