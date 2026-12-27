import Image from "next/image";
import {
  ExposureCta, OfficeCards, PageHero, PageJsonLd, PageLink, Section, SourceLink, pageMetadata,
} from "@/components/page";
import { ORG_ID, WEBSITE_ID } from "@/lib/json-ld";

const PATH = "/about";
const LINKEDIN = "https://www.linkedin.com/in/mohamed-mowafy/";
const DESCRIPTION =
  "PurpleGuard is the managed security services brand of MH-Enterprise, founded in 2024, with offices in Dubai and Cairo.";

export const metadata = pageMetadata({
  path: PATH,
  title: "About PurpleGuard, a Brand of MH-Enterprise",
  description: DESCRIPTION,
  ogTitle: "About PurpleGuard",
  ogSubtitle: "A brand of MH-Enterprise",
  category: "About",
});

const crumbs = [{ name: "Home", url: "/" }, { name: "About", url: PATH }];

const data = [
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About PurpleGuard",
    description: DESCRIPTION,
    url: `https://www.purpleguard.io${PATH}`,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": ORG_ID },
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Mohamed Mowafy",
    jobTitle: "Co-Founder and CEO",
    worksFor: { "@id": ORG_ID },
    sameAs: LINKEDIN,
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={data} />
      <PageHero crumbs={crumbs} eyebrow="About" title="About PurpleGuard">
        <p>
          PurpleGuard is the managed security services brand of MH-Enterprise. It was founded in 2024 and works from
          Dubai and Cairo. It serves organisations in the United Arab Emirates and Egypt, and in Saudi Arabia remotely.
        </p>
      </PageHero>

      <Section title="What is PurpleGuard?">
        <p>
          PurpleGuard, sometimes written Purple Guard, runs cyber security for organisations: a managed SOC, endpoint
          protection, external risk monitoring, penetration testing, managed security controls and implementation
          projects. See <PageLink href="/services">our cybersecurity services</PageLink>.
        </p>
        <p>
          Other businesses use similar names. If you were looking for one in a different line of work, this is not it:
          what we do is cyber security.
        </p>
      </Section>

      <Section title="PurpleGuard and MH-Enterprise" tone="tint">
        <p>
          PurpleGuard is part of <SourceLink href="https://www.mh-enterprise.com">MH-Enterprise</SourceLink>, which was
          founded in 2007.
        </p>
        <p>
          PurpleGuard itself dates from 2024. PurpleGuard FZCO was established that year in the Dubai Silicon Oasis free
          zone in the United Arab Emirates, and PurpleGuard Egypt followed the same year. They have the same founders and
          work as one company, with each branch under its own country&apos;s law. The <PageLink href="/terms">terms</PageLink>{" "}
          set this out.
        </p>
      </Section>

      <Section title="Who leads PurpleGuard">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <Image src="/events/mohamed-mowafy.webp" alt="Mohamed Mowafy, Co-Founder and CEO of PurpleGuard"
            width={144} height={144} className="h-36 w-36 rounded-[14px] object-cover" />
          <div>
            <h3 className="text-xl font-semibold text-slate-900">Mohamed Mowafy</h3>
            <p>Co-Founder and CEO</p>
            <p className="flex min-h-11 items-center">
              <SourceLink href={LINKEDIN}>Mohamed Mowafy on LinkedIn</SourceLink>
            </p>
          </div>
        </div>
      </Section>

      <Section title="How we work: we test what we monitor" tone="tint">
        <p>
          We have our own <PageLink href="/services/penetration-testing">penetration testing</PageLink> team. What it
          finds, and what the exposure reports show, becomes detection rules in our SOC. We call that the Purple loop.
        </p>
        <p>
          Our analysts read Arabic. And you decide how much we may do without asking: advise only, act after your
          approval, or act on authority you gave in advance, depending on the package.
        </p>
      </Section>

      <Section title="Where we are" wide>
        <OfficeCards />
        <p className="max-w-3xl">
          Read about our work in <PageLink href="/locations/uae">the UAE</PageLink>,{" "}
          <PageLink href="/locations/egypt">Egypt</PageLink> and{" "}
          <PageLink href="/locations/saudi-arabia">Saudi Arabia</PageLink>.
        </p>
      </Section>

      <Section title="What we publish and where to meet us" tone="tint">
        <p>
          The <PageLink href="/reports/egypt-threat-report-2026">Egypt 2026 threat report</PageLink> is due in early
          2027. We hold webinars in Arabic, listed under <PageLink href="/events">events</PageLink>.
        </p>
        <p>
          We were an exhibitor at <PageLink href="/events/cysec-egypt-2026">CYSEC Egypt 2026</PageLink> on 4 November
          2026.
        </p>
      </Section>

      <ExposureCta title="Before the first call">
        <p>
          A free exposure report shows what is visible about your organisation from the internet, so you can judge our
          work on your own data. Or use the contact button below.
        </p>
      </ExposureCta>
    </main>
  );
}
