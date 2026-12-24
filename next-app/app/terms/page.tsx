import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown, ScrollText } from "lucide-react";
import { breadcrumbJsonLd, ogImageUrl } from "@/lib/json-ld";

const EMAIL = "hello@purpleguard.io";
const DESCRIPTION =
  "The terms for using the PurpleGuard website: acceptable use, reports and downloads, intellectual property, liability and governing law.";

const OG = ogImageUrl({
  title: "Terms of Service",
  subtitle: "The terms for using the PurpleGuard website.",
  category: "Legal",
  color: "purple",
});

export const metadata: Metadata = {
  title: "Terms of Service",
  description: DESCRIPTION,
  alternates: { canonical: "https://www.purpleguard.io/terms" },
  openGraph: {
    title: "Terms of Service | PurpleGuard",
    description: DESCRIPTION,
    url: "https://www.purpleguard.io/terms",
    images: [{ url: OG, width: 1200, height: 630, alt: "PurpleGuard Terms of Service" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | PurpleGuard",
    description: DESCRIPTION,
    images: [OG],
  },
};

const sections = [
  { id: "about-these-terms", label: "About these terms" },
  { id: "who-we-are", label: "Who we are" },
  { id: "the-site-and-our-services", label: "The site and our services" },
  { id: "information-estimates-and-reports", label: "Information, estimates and reports" },
  { id: "forms-downloads-and-events", label: "Forms, downloads and events" },
  { id: "acceptable-use", label: "Acceptable use" },
  { id: "intellectual-property", label: "Intellectual property" },
  { id: "third-party-services-and-links", label: "Third-party services and links" },
  { id: "privacy", label: "Privacy" },
  { id: "availability-and-liability", label: "Availability and liability" },
  { id: "changes", label: "Changes" },
  { id: "governing-law", label: "Governing law" },
  { id: "contact", label: "Contact" },
];

function SectionLinks() {
  return (
    <>
      {sections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          className="block px-3 py-2 rounded-md text-sm text-slate-300 hover:text-white hover:bg-white/[0.04] transition-colors"
        >
          {s.label}
        </a>
      ))}
    </>
  );
}

export default function TermsPage() {
  const breadcrumb = breadcrumbJsonLd([
    { name: "Home", url: "/" },
    { name: "Terms of Service", url: "/terms" },
  ]);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <section className="relative bg-gradient-to-br from-[#0b0a12] via-slate-900 to-[#0b0a12] border-b border-white/[0.06]">
        <div className="relative max-w-6xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
          <div className="inline-flex items-center gap-2 bg-purple-500/15 border border-purple-400/30 text-purple-200 px-3 py-1 rounded-full text-xs font-semibold mb-5">
            <ScrollText className="w-3.5 h-3.5" aria-hidden="true" />
            Legal · Terms
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 tracking-tight">Terms of Service</h1>
          <p className="text-xl text-purple-200 font-light mb-4">The terms for using this website.</p>
          <p className="text-sm text-slate-400">Effective date: December 2026</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-12">
          <details className="group lg:hidden mb-8 bg-white/[0.04] border border-white/[0.08] rounded-lg">
            <summary className="flex items-center justify-between px-4 py-3 text-sm font-semibold cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              Table of Contents
              <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <nav aria-label="Table of contents" className="p-2">
              <SectionLinks />
            </nav>
          </details>

          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3 px-3">
                On this page
              </div>
              <nav aria-label="On this page" className="space-y-0.5">
                <SectionLinks />
              </nav>
            </div>
          </aside>

          <article className="max-w-[720px] text-slate-300" style={{ lineHeight: 1.8 }}>
            <style>{`
              .prose-section { scroll-margin-top: 90px; }
              .prose-section h2 {
                color: #fff;
                font-size: 1.6rem;
                font-weight: 700;
                margin-top: 3rem;
                margin-bottom: 1rem;
                letter-spacing: -0.01em;
              }
              .prose-section:first-child h2 { margin-top: 0; }
              .prose-section h3 {
                color: #fff;
                font-size: 1.05rem;
                font-weight: 600;
                margin-top: 1.5rem;
                margin-bottom: 0.5rem;
              }
              .prose-section p { margin-bottom: 1rem; }
              .prose-section a { color: #c4b5fd; text-decoration: underline; text-underline-offset: 3px; }
              .prose-section a:hover { color: #ddd6fe; }
              .prose-section ul { margin: 1rem 0; padding-left: 1.25rem; list-style: disc; }
              .prose-section ul li { margin-bottom: 0.4rem; }
              .prose-section .callout {
                border-left: 3px solid #a78bfa;
                background: rgba(124, 58, 237, 0.08);
                padding: 1rem 1.25rem;
                border-radius: 0 8px 8px 0;
                margin: 1.5rem 0;
                color: #e2e8f0;
              }
              .prose-section .divider {
                border: 0;
                border-top: 1px solid rgba(255,255,255,0.06);
                margin: 1.5rem 0;
              }
            `}</style>

            <section id="about-these-terms" className="prose-section">
              <h2>1. About these terms</h2>
              <p>These terms apply to your use of www.purpleguard.io (the &quot;site&quot;). By using the site you accept them. If you do not accept them, please do not use the site.</p>
            </section>

            <section id="who-we-are" className="prose-section">
              <h2>2. Who we are</h2>
              <p>PurpleGuard (&quot;PurpleGuard&quot;, &quot;we&quot;, &quot;us&quot;) works through two companies: PurpleGuard FZCO, established in the Dubai Silicon Oasis free zone, UAE, and PurpleGuard Egypt, established in Egypt. PurpleGuard is the managed security services brand of MH-Enterprise, with offices in Dubai and Cairo. You can reach us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, <a href="tel:+971585159666">+971 58 515 9666</a> (Dubai) or <a href="tel:+201012290303">+20 101 229 0303</a> (Cairo).</p>
            </section>

            <section id="the-site-and-our-services" className="prose-section">
              <h2>3. The site and our services</h2>
              <p>The site describes our services in general terms. It is not an offer or a contract to provide them. Any security service we deliver is governed by a separate written agreement between you and us. If that agreement and these terms conflict, the agreement applies to the service.</p>
            </section>

            <section id="information-estimates-and-reports" className="prose-section">
              <h2>4. Information, estimates and reports</h2>
              <p>Articles, reports, events and other material on the site are general information. They are not security, legal or compliance advice for your organisation. Threats and regulations change, and material may be out of date when you read it.</p>
              <p>Results from calculators or questionnaires on the site are indicative. They are not a quotation. Only a written proposal from us sets out scope and fees.</p>
            </section>

            <section id="forms-downloads-and-events" className="prose-section">
              <h2>5. Forms, downloads and events</h2>
              <p>When you request a report, a recording or a call, or register for an event, please give accurate details and use contact details you are entitled to use. We may change or cancel an event. Download links are for the person who asked for them.</p>
            </section>

            <section id="acceptable-use" className="prose-section">
              <h2>6. Acceptable use</h2>
              <p>You must not:</p>
              <ul>
                <li>use the site in a way that breaks the law or infringes anyone&apos;s rights;</li>
                <li>scan, probe or test the security of the site, or try to bypass its protections, without our written permission;</li>
                <li>disrupt the site, or send malicious code or automated or spam submissions through it;</li>
                <li>impersonate another person or organisation.</li>
              </ul>
              <p>If you believe you have found a security problem on the site, please email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
            </section>

            <section id="intellectual-property" className="prose-section">
              <h2>7. Intellectual property</h2>
              <p>The site and its content, including text, reports, graphics and the PurpleGuard name and logo, belong to us or to those who license them to us. You may view, download and share our published material for your own internal, non-commercial use if you keep it unchanged and credit PurpleGuard. Any other use needs our written permission. Other companies&apos; names and logos belong to their owners.</p>
            </section>

            <section id="third-party-services-and-links" className="prose-section">
              <h2>8. Third-party services and links</h2>
              <p>The site uses or links to services run by others, such as Calendly and WhatsApp. Their own terms and privacy policies apply when you use them. We do not control them and are not responsible for their content.</p>
            </section>

            <section id="privacy" className="prose-section">
              <h2>9. Privacy</h2>
              <p>Our <Link href="/privacy">Privacy Policy</Link> explains how we handle personal data and cookies.</p>
            </section>

            <section id="availability-and-liability" className="prose-section">
              <h2>10. Availability and liability</h2>
              <p>We provide the site as it is and do not promise that it will always be available or free of errors. As far as the law allows, we are not liable for loss that results from using the site or relying on its content. Nothing in these terms limits liability that cannot be limited by law, or our obligations under a signed service agreement.</p>
            </section>

            <section id="changes" className="prose-section">
              <h2>11. Changes</h2>
              <p>We may update these terms. The date at the top shows the current version, which applies from the day it is published.</p>
            </section>

            <section id="governing-law" className="prose-section">
              <h2>12. Governing law</h2>
              <p>Each PurpleGuard company works under the law of its own country. If you use the site from Egypt, these terms are between you and PurpleGuard Egypt, Egyptian law applies and the competent courts of Egypt have jurisdiction. If you use it from anywhere else, these terms are between you and PurpleGuard FZCO, the laws of the UAE as they apply in Dubai Silicon Oasis govern them, and the competent courts of the UAE have jurisdiction.</p>
            </section>

            <section id="contact" className="prose-section">
              <h2>13. Contact</h2>
              <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a> · <a href="tel:+971585159666">+971 58 515 9666</a> (Dubai) · <a href="tel:+201012290303">+20 101 229 0303</a> (Cairo)</p>
            </section>
          </article>
        </div>
      </div>
    </main>
  );
}
