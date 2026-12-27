const BASE = "https://www.purpleguard.io";

/** Stable node ids: every page's markup refers to these instead of repeating the company. */
export const ORG_ID = `${BASE}/#organization`;
export const WEBSITE_ID = `${BASE}/#website`;

// Cities only until the street addresses are confirmed, so the offices are Places, not LocalBusiness.
const OFFICES = [
  { id: "office-dubai", city: "Dubai", country: "AE", telephone: "+971585159666", areaServed: ["AE", "SA"] },
  { id: "office-cairo", city: "Cairo", country: "EG", telephone: "+201012290303", areaServed: ["EG"] },
];

const postalAddress = (office: (typeof OFFICES)[number]) => ({
  "@type": "PostalAddress",
  addressLocality: office.city,
  addressCountry: office.country,
});

/** The one site-wide block (root layout): Organization with both offices, and WebSite. */
export function siteGraphJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "PurpleGuard",
        alternateName: "Purple Guard",
        url: BASE,
        logo: { "@type": "ImageObject", url: `${BASE}/logo.png`, width: 589, height: 213 },
        description:
          "PurpleGuard is a managed security services provider for organisations in the UAE, Egypt and Saudi Arabia: managed SOC, penetration testing, digital risk protection and managed security infrastructure.",
        foundingDate: "2024",
        parentOrganization: {
          "@type": "Organization",
          name: "MH-Enterprise",
          url: "https://www.mh-enterprise.com",
          foundingDate: "2007",
        },
        email: "hello@purpleguard.io",
        telephone: OFFICES.map((office) => office.telephone),
        address: OFFICES.map(postalAddress),
        location: OFFICES.map((office) => ({
          "@type": "Place",
          "@id": `${BASE}/#${office.id}`,
          name: `PurpleGuard ${office.city}`,
          telephone: office.telephone,
          address: postalAddress(office),
        })),
        contactPoint: OFFICES.map((office) => ({
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: office.telephone,
          email: "hello@purpleguard.io",
          areaServed: office.areaServed,
          availableLanguage: ["English", "Arabic"],
        })),
        areaServed: [
          { "@type": "Country", name: "United Arab Emirates" },
          { "@type": "Country", name: "Egypt" },
          { "@type": "Country", name: "Saudi Arabia" },
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: "PurpleGuard",
        alternateName: "Purple Guard",
        url: BASE,
        description: "Managed security services for organisations in the UAE, Egypt and Saudi Arabia.",
        inLanguage: "en",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function serviceJsonLd({
  name,
  description,
  url,
  price,
  category,
}: {
  name: string;
  description: string;
  url: string;
  price?: string;
  category?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${BASE}${url}`,
    provider: { "@id": ORG_ID },
    areaServed: [
      { "@type": "Country", name: "United Arab Emirates" },
      { "@type": "Country", name: "Egypt" },
      { "@type": "Country", name: "Saudi Arabia" },
    ],
    ...(category ? { serviceType: category } : {}),
    ...(price ? { offers: { "@type": "Offer", price, priceCurrency: "USD", priceSpecification: { "@type": "UnitPriceSpecification", referenceQuantity: { "@type": "QuantitativeValue", unitText: "month" } } } } : {}),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function articleJsonLd({
  title,
  description,
  url,
  datePublished,
  dateModified,
  authorName,
  section,
  image,
}: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
  section?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE}${url}` },
    url: `${BASE}${url}`,
    datePublished,
    dateModified: dateModified ?? datePublished,
    inLanguage: "en",
    // The author stays an Organization until a named person is set.
    author: { "@type": "Organization", name: authorName, url: BASE, parentOrganization: { "@id": ORG_ID } },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": WEBSITE_ID },
    ...(section ? { articleSection: section } : {}),
    ...(image ? { image: [image.startsWith("http") ? image : `${BASE}${image}`] } : {}),
  };
}

/**
 * Egypt 2026 threat report: the report, and the first-half figures shown on its page.
 * datePublished is left out until the report is released; add the real date then.
 */
export function egyptReportJsonLd({ name, description, url }: { name: string; description: string; url: string }) {
  const page = `${BASE}${url}`;
  const egypt = { "@type": "Country", name: "Egypt" };
  const author = {
    "@type": "Person",
    name: "Mohamed Mowafy",
    jobTitle: "Co-Founder and CEO",
    worksFor: { "@id": ORG_ID },
    sameAs: "https://www.linkedin.com/in/mohamed-mowafy/",
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Report",
        "@id": `${page}#report`,
        name,
        description,
        url: page,
        about: [{ "@type": "Thing", name: "Cyber threats targeting Egyptian organizations" }, egypt],
        inLanguage: ["en", "ar"],
        isAccessibleForFree: true,
        author,
        publisher: { "@id": ORG_ID },
        isPartOf: { "@id": WEBSITE_ID },
      },
      {
        "@type": "Dataset",
        "@id": `${page}#figures`,
        name: "Cyber threat figures for Egypt, January to June 2026",
        description:
          "Confirmed victims in Egypt by incident type, and Egypt's regional standing by cyber threats, from January to June 2026, compiled and validated by the PurpleGuard SOC team.",
        url: page,
        temporalCoverage: "2026-01-01/2026-06-30",
        spatialCoverage: egypt,
        measurementTechnique:
          "Aggregated from threat-intelligence, SIEM and attack-surface platforms, monitored customer environments and regional vendor reports, then validated and categorized by the PurpleGuard SOC team.",
        variableMeasured: [
          "Confirmed victims by incident type",
          "Regional ranking by cyber threats",
        ],
        isAccessibleForFree: true,
        creator: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url === "/" ? BASE : `${BASE}${item.url}`,
    })),
  };
}

export function ogImageUrl(params: {
  title: string;
  subtitle?: string;
  category?: string;
  color?: string;
}) {
  const p = new URLSearchParams({
    title: params.title,
    subtitle: params.subtitle ?? "Managed Security Services — UAE, Egypt & KSA",
    category: params.category ?? "MSSP",
    color: params.color ?? "purple",
  });
  return `/api/og?${p.toString()}`;
}

const absolute = (url: string) => (url.startsWith("http") ? url : `${BASE}${url}`);

/** Serialised for a script tag: text from Teams cannot close the tag early. */
export function jsonLdScript(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function eventJsonLd({
  name,
  description,
  url,
  startDate,
  endDate,
  image,
  performers,
  upcoming,
}: {
  name: string;
  description: string;
  url: string;
  startDate: string;
  endDate?: string;
  image: string;
  performers: string[];
  upcoming: boolean;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    "@id": `${absolute(url)}#event`,
    name,
    description,
    url: absolute(url),
    startDate,
    ...(endDate ? { endDate } : {}),
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    // schema.org has no "completed" status, so a past event stays scheduled.
    eventStatus: "https://schema.org/EventScheduled",
    location: { "@type": "VirtualLocation", url: absolute(url) },
    inLanguage: "ar",
    image: [absolute(image)],
    organizer: { "@id": ORG_ID },
    ...(performers.length > 0 ? { performer: performers.map((person) => ({ "@type": "Person", name: person })) } : {}),
    ...(upcoming
      ? {
          isAccessibleForFree: true,
          offers: {
            "@type": "Offer",
            price: 0,
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            url: absolute(url),
          },
        }
      : {}),
  };
}

export function recordingJsonLd({
  name,
  description,
  videoId,
  uploadDate,
  durationSeconds,
}: {
  name: string;
  description: string;
  videoId: string;
  uploadDate: string;
  durationSeconds: number;
}) {
  const hours = Math.floor(durationSeconds / 3600);
  const minutes = Math.floor((durationSeconds % 3600) / 60);
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl: [`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`],
    uploadDate,
    duration: `PT${hours}H${minutes}M${durationSeconds % 60}S`,
    url: `https://www.youtube.com/watch?v=${videoId}`,
    embedUrl: `https://www.youtube.com/embed/${videoId}`,
    inLanguage: "ar",
  };
}

export function collectionPageJsonLd({
  name,
  description,
  url,
  items,
}: {
  name: string;
  description: string;
  url: string;
  items: { name: string; url: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: absolute(url),
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: absolute(item.url),
      })),
    },
  };
}

/** An in-person conference PurpleGuard attended: the organizer is not us. */
export function conferenceJsonLd({
  name,
  description,
  url,
  date,
  image,
  venue,
  organizer,
}: {
  name: string;
  description: string;
  url: string;
  date: string;
  image: string;
  venue: { name: string; locality: string; region: string; country: string };
  organizer: { name: string; url: string };
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    "@id": `${absolute(url)}#event`,
    name,
    description,
    url: absolute(url),
    startDate: date,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: venue.name,
      address: {
        "@type": "PostalAddress",
        addressLocality: venue.locality,
        addressRegion: venue.region,
        addressCountry: venue.country,
      },
    },
    image: [absolute(image)],
    organizer: { "@type": "Organization", name: organizer.name, url: organizer.url },
    contributor: { "@id": ORG_ID },
  };
}
