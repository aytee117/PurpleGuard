import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { breadcrumbJsonLd, jsonLdScript, ogImageUrl } from "@/lib/json-ld";
import { GUIDE_REVIEWER, ROUTES, isPublic } from "@/lib/site-routes";

const BASE = "https://www.purpleguard.io";

export const CTA_LABEL = "Get a free exposure report";
export const CTA_HREF = "/free-exposure-report";

export const primaryButton =
  "inline-flex min-h-11 items-center justify-center rounded-lg bg-[#6633cc] px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-[#5528ad] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ad8ce6]";
const darkSecondary =
  "inline-flex min-h-11 items-center justify-center rounded-lg border border-white/30 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ad8ce6]";

const gridBackground = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
  backgroundSize: "56px 56px",
  maskImage: "radial-gradient(ellipse 80% 70% at 50% 0%, #000 40%, transparent 100%)",
  WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 0%, #000 40%, transparent 100%)",
};

/** Title, description, canonical and social tags for one page. */
export function pageMetadata({
  path, title, description, ogTitle, ogSubtitle, category,
}: {
  path: string; title: string; description: string;
  ogTitle: string; ogSubtitle: string; category: string;
}): Metadata {
  const url = `${BASE}${path}`;
  const image = ogImageUrl({ title: ogTitle, subtitle: ogSubtitle, category });
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", siteName: "PurpleGuard", locale: "en_US", title, description, url,
      images: [{ url: image, width: 1200, height: 630, alt: ogTitle }],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image, alt: ogTitle }] },
  };
}

/** Call first in every guide page: 404 on the live site until guides are public. */
export function requirePublic(path: string) {
  if (!isPublic(path)) notFound();
}

export type Crumb = { name: string; url: string };

/** Structured data for the page: its breadcrumb plus any extra objects. */
export function PageJsonLd({ crumbs, data = [] }: { crumbs: Crumb[]; data?: object[] }) {
  return (
    <>
      {[breadcrumbJsonLd(crumbs), ...data].map((item, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(item) }} />
      ))}
    </>
  );
}

/** In-content link. A guide that is not public yet renders as plain text. */
export function PageLink({ href, children }: { href: string; children: ReactNode }) {
  if (!isPublic(href)) return <>{children}</>;
  return (
    <Link href={href} className="font-medium text-[#6633cc] underline underline-offset-4 hover:text-[#5528ad]">
      {children}
    </Link>
  );
}

/** Text that only makes sense with its guide: left out while the guide is not public. */
export function GuideText({ href, children }: { href: string; children: ReactNode }) {
  return isPublic(href) ? <>{children}</> : null;
}

/** Link to an official source on another site. */
export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className="font-medium text-[#6633cc] underline underline-offset-4 hover:text-[#5528ad]">
      {children}
    </a>
  );
}

/** Dark page header: visible breadcrumb, eyebrow, H1, intro and buttons. */
export function PageHero({
  crumbs, eyebrow, title, children, cta = true, secondary = { href: "/contact", label: "Contact us" },
}: {
  crumbs: Crumb[]; eyebrow: string; title: string; children: ReactNode;
  cta?: boolean; secondary?: { href: string; label: string } | null;
}) {
  return (
    <header className="relative overflow-hidden bg-[#0b0a12]">
      <div className="absolute inset-0" aria-hidden="true" style={gridBackground} />
      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-20">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[#aaa4bc]">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            {crumbs.map((crumb, i) => (
              <li key={crumb.url} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i === crumbs.length - 1 ? (
                  <span aria-current="page">{crumb.name}</span>
                ) : isPublic(crumb.url) ? (
                  <Link href={crumb.url} className="hover:text-white">{crumb.name}</Link>
                ) : (
                  <span>{crumb.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="pg-eyebrow mb-4 text-xs uppercase text-[#ad8ce6]">{eyebrow}</p>
        <h1 className="max-w-4xl text-4xl font-bold text-white lg:text-5xl">{title}</h1>
        <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-[#d2cedd] [&_a]:!text-[#ccb8f0] [&_a:hover]:!text-white">{children}</div>
        {(cta || secondary) && (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {cta && <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>}
            {secondary && <Link href={secondary.href} className={darkSecondary}>{secondary.label}</Link>}
          </div>
        )}
      </div>
    </header>
  );
}

/** One H2 section. `wide` is for tables and card grids. */
export function Section({
  id, title, children, tone = "white", wide = false,
}: {
  id?: string; title: string; children: ReactNode; tone?: "white" | "tint"; wide?: boolean;
}) {
  return (
    <section id={id} className={`scroll-mt-20 py-12 lg:py-16 ${tone === "tint" ? "bg-[#f6f4fa]" : "bg-white"}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="max-w-3xl text-3xl font-bold text-slate-900">{title}</h2>
        <div className={`mt-6 space-y-5 text-lg leading-relaxed text-slate-700 ${wide ? "" : "max-w-3xl"}`}>{children}</div>
      </div>
    </section>
  );
}

export function BulletList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-6 marker:text-[#6633cc]">
      {items.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
  );
}

export function StepList({ steps }: { steps: { title: string; text: ReactNode }[] }) {
  return (
    <ol className="space-y-5">
      {steps.map((step, i) => (
        <li key={step.title} className="flex gap-4">
          <span aria-hidden="true" className="pg-eyebrow mt-1 text-sm text-[#6633cc]">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3 className="text-xl font-semibold text-slate-900">{step.title}</h3>
            <div className="mt-1">{step.text}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Numbered stages: left to right on wide screens, top to bottom on phones. `loop` marks a stage that feeds back to the start. */
export function Timeline({ steps }: { steps: { title: string; text: ReactNode; loop?: boolean }[] }) {
  return (
    <ol className="grid md:auto-cols-fr md:grid-flow-col md:gap-6">
      {steps.map((step, i) => (
        <li key={step.title} className="relative flex items-center gap-5 pb-8 last:pb-0 md:flex-col md:items-center md:pb-0 md:text-center">
          {i > 0 && <span aria-hidden="true" className="absolute left-[23px] top-0 h-1/2 w-0.5 bg-[#ccb8f0] md:left-[calc(-50%-12px)] md:top-[23px] md:h-0.5 md:w-[calc(100%+24px)]" />}
          {i < steps.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-[23px] h-1/2 w-0.5 bg-[#ccb8f0] md:hidden" />}
          <span aria-hidden="true" className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#6633cc] text-lg font-bold text-white">
            {i + 1}
            {step.loop && (
              <svg viewBox="0 0 72 72" fill="none" stroke="#6633cc" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="absolute -inset-3 h-[72px] w-[72px]">
                <path d="M52 8.3A32 32 0 1 1 20 8.3" />
                <path d="M11 8.5l9.5-.6L17.5 17" />
              </svg>
            )}
          </span>
          <div>
            <h3 className="text-xl font-semibold text-slate-900">{step.title}</h3>
            <div className="mt-1 text-base">{step.text}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function CardGrid({ cards }: { cards: { title: string; text: ReactNode; href?: string }[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card) => (
        <div key={card.title} className="rounded-[14px] border border-[#d2cedd] bg-white p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-slate-900">
            {card.href ? <PageLink href={card.href}>{card.title}</PageLink> : card.title}
          </h3>
          <div className="mt-2 text-base leading-relaxed text-slate-600">{card.text}</div>
        </div>
      ))}
    </div>
  );
}

/** Real table; scrolls sideways inside its own box on phones. */
// On phones each row becomes a block with its column names above the values, so no column is off screen.
// The explicit roles keep the table readable to screen readers once the CSS display changes.
export function CompareTable({ caption, head, rows }: { caption: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div role="region" aria-label={caption} tabIndex={0} className="overflow-x-auto rounded-[14px] border border-[#d2cedd] bg-white">
      <table role="table" className="w-full border-collapse text-left text-base max-sm:block sm:min-w-[640px]">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="bg-[#f3eefc] text-slate-900 max-sm:sr-only">
          <tr role="row">{head.map((cell) => <th key={cell} role="columnheader" scope="col" className="px-4 py-3 font-semibold">{cell}</th>)}</tr>
        </thead>
        <tbody role="rowgroup" className="max-sm:block">
          {rows.map((row, r) => (
            <tr key={r} role="row" className="border-t border-[#e9e6f0] align-top max-sm:block max-sm:pb-3 max-sm:first:border-t-0">
              {row.map((cell, c) =>
                c === 0
                  ? <th key={c} role="rowheader" scope="row" className="px-4 py-3 font-semibold text-slate-900 max-sm:block max-sm:bg-[#f3eefc]">{cell}</th>
                  : <td key={c} role="cell" data-label={head[c]} className="px-4 py-3 max-sm:block max-sm:pb-0 max-sm:before:block max-sm:before:text-sm max-sm:before:font-semibold max-sm:before:text-slate-600 max-sm:before:content-[attr(data-label)]">{cell}</td>,
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Visible questions and answers. No FAQ structured data, on purpose. */
export function FaqSection({ items, title = "Frequently asked questions" }: {
  items: { question: string; answer: ReactNode }[]; title?: string;
}) {
  return (
    <Section id="faq" title={title} tone="tint">
      <div className="space-y-6">
        {items.map((item) => (
          <div key={item.question}>
            <h3 className="text-xl font-semibold text-slate-900">{item.question}</h3>
            <div className="mt-2">{item.answer}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export const OFFICES = [
  { place: "Dubai, United Arab Emirates", tel: "+971585159666", display: "+971 58 515 9666" },
  { place: "Cairo, Egypt", tel: "+201012290303", display: "+20 101 229 0303" },
];

/** Offices and phones. Saudi Arabia is served remotely. */
export function OfficeCards({ saudi = true }: { saudi?: boolean }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {OFFICES.map((office) => (
        <div key={office.tel} className="rounded-[14px] border border-[#d2cedd] bg-white p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-slate-900">{office.place}</h3>
          <a href={`tel:${office.tel}`} className="mt-2 inline-flex min-h-11 items-center font-medium text-[#6633cc] underline underline-offset-4">{office.display}</a>
        </div>
      ))}
      {saudi && (
        <div className="rounded-[14px] border border-[#d2cedd] bg-white p-6 shadow-sm">
          <h3 className="text-xl font-semibold text-slate-900">Saudi Arabia</h3>
          <p className="mt-2 text-base text-slate-600">Served remotely by our Dubai and Cairo teams.</p>
        </div>
      )}
    </div>
  );
}

/** Closing block of every page. */
export function ExposureCta({ title = "See what attackers can see", children }: { title?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-[#0b0a12]">
      <div className="absolute inset-0" aria-hidden="true" style={gridBackground} />
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <h2 className="max-w-3xl text-3xl font-bold text-white">{title}</h2>
        <div className="mt-4 max-w-2xl text-lg leading-relaxed text-[#d2cedd] [&_a]:!text-[#ccb8f0] [&_a:hover]:!text-white">
          {children ?? (
            <p>
              From your domain name alone, the free external exposure report checks for leaked credentials,
              look-alike domains, exposed systems, and weak email and website settings. You see a score, the findings
              by severity and how to fix them. There is no commitment.
            </p>
          )}
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>
          <Link href="/contact" className={darkSecondary}>Contact us</Link>
        </div>
      </div>
    </section>
  );
}

/** Reviewer and dates under a guide's header. */
export function GuideByline({ path }: { path: string }) {
  const updated = ROUTES[path]?.updated;
  return (
    <div className="border-b border-[#e9e6f0] bg-white">
      <p className="mx-auto max-w-6xl px-4 py-4 text-sm text-slate-600 sm:px-6">
        {GUIDE_REVIEWER && <>Reviewed by {GUIDE_REVIEWER.name}, {GUIDE_REVIEWER.role}. </>}
        {updated && (
          <>Updated <time dateTime={updated}>
            {new Date(`${updated}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}
          </time></>
        )}
      </p>
    </div>
  );
}

/** Article data for a guide. The reviewer appears only once named. */
export function guideJsonLd({ path, headline, description }: { path: string; headline: string; description: string }) {
  const org = { "@id": `${BASE}/#organization` };
  const updated = ROUTES[path]?.updated;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BASE}${path}`,
      ...(GUIDE_REVIEWER ? { reviewedBy: { "@type": "Person", name: GUIDE_REVIEWER.name, jobTitle: GUIDE_REVIEWER.role } } : {}),
    },
    author: org,
    publisher: org,
    datePublished: updated,
    dateModified: updated,
  };
}
