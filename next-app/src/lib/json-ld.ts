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
        url: BASE,
        logo: { "@type": "ImageObject", url: `${BASE}/logo.png`, width: 589, height: 213 },
        description:
          "PurpleGuard is a managed security services provider (MSSP) delivering subscription-based cybersecurity for SMEs and mid-market organizations in UAE, Egypt, and KSA.",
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
        url: BASE,
        description: "Managed security services provider for SMEs in UAE, Egypt, and KSA.",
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
