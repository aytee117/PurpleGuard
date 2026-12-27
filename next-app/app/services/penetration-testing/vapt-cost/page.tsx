import Link from "next/link";
import {
  BulletList, ExposureCta, FaqSection, PageHero, PageJsonLd, PageLink, Section,
  SourceLink, pageMetadata, primaryButton, GuideText,
} from "@/components/page";
import { ROUTES } from "@/lib/site-routes";

const BASE = "https://www.purpleguard.io";
const PATH = "/services/penetration-testing/vapt-cost";
const CALCULATOR = "/services/penetration-testing/calculator";
const TITLE = "VAPT Cost: What Decides the Price of a Test | PurpleGuard";
const HEADLINE = "What does VAPT cost? The factors that decide it";
const DESCRIPTION =
  "What makes a VAPT cost more or less: scope, depth and frequency. How to size your scope and what to check in a quote before you compare.";

export const metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  ogTitle: "What does VAPT cost?",
  ogSubtitle: "The factors that decide it",
  category: "Penetration testing",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Penetration testing", url: "/services/penetration-testing" },
  { name: "VAPT cost", url: PATH },
];

const FACTORS = [
  {
    title: "Assessment only, or assessment plus test",
    text: (
      <>
        A penetration test adds exploitation to the list of weaknesses, so it is more work. <GuideText href="/services/penetration-testing/vulnerability-assessment-vs-penetration-testing">See{" "}
        <PageLink href="/services/penetration-testing/vulnerability-assessment-vs-penetration-testing">
          how the assessment and the test differ
        </PageLink>.{" "}</GuideText>Count it as one choice: the service type.
      </>
    ),
  },
  {
    title: "Network coverage and IP addresses",
    text: "Internal, external or both. Count the internal IP addresses (servers, workstations, network devices) and the external ones (public-facing only). More addresses mean more to scan and to validate.",
  },
  {
    title: "Additional sites or segmented networks",
    text: "Separate physical sites and segments need more setup and may need an extra collector agent. Count the sites and the segments that cannot reach each other.",
  },
  {
    title: "Web and API applications, and their depth",
    text: "Count each application or API in scope, then choose automated or manual depth. Manual depth tests authentication and business logic, so it takes more work.",
  },
  {
    title: "Active Directory",
    text: "None, baseline or professional. The professional assessment includes a credential audit, access control list analysis and penetration testing, so it is more work than the baseline.",
  },
  {
    title: "One-time or annual",
    text: "A one-time engagement is a single round with a retest. An annual service continues through the year, so it covers more work.",
  },
  {
    title: "Compliance requirement",
    text: "If a framework or an auditor needs evidence, the reporting takes extra work. Name the framework at the start.",
  },
];

export default function VaptCostPage() {
  const updated = ROUTES[PATH]?.updated;
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: HEADLINE,
    description: DESCRIPTION,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${BASE}${PATH}` },
    author: { "@id": `${BASE}/#organization` },
    publisher: { "@id": `${BASE}/#organization` },
    datePublished: updated,
    dateModified: updated,
  };

  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[article]} />
      <PageHero crumbs={crumbs} eyebrow="Penetration testing" title={HEADLINE} secondary={{ href: CALCULATOR, label: "Size your scope" }}>
        <p>
          VAPT cost follows mainly the scope, the depth and the frequency. We quote in writing
          after scoping, so this page shows no figures. A number given before anyone knows your
          systems would not be the number you pay. What follows helps you prepare a scope and compare
          quotes.
        </p>
      </PageHero>

      <Section title="What decides the cost of penetration testing">
        <p>
          Penetration testing cost rises with the work involved, because testing needs time and
          expertise (
          <SourceLink href="https://csrc.nist.gov/pubs/sp/800/115/final">NIST SP 800-115</SourceLink>,
          section 5.2). These are the factors, named as in our{" "}
          <PageLink href={CALCULATOR}>penetration testing calculator</PageLink>.
        </p>
        {FACTORS.map((factor) => (
          <div key={factor.title}>
            <h3 className="text-xl font-semibold text-slate-900">{factor.title}</h3>
            <p className="mt-1">{factor.text}</p>
          </div>
        ))}
      </Section>

      <Section title="How much does a penetration test cost for your scope?" tone="tint">
        <p>Write these down before you ask anyone:</p>
        <BulletList
          items={[
            "the assets: internal and external IP addresses",
            "the web and API applications, and the depth you want",
            "your sites and segmented networks",
            "when testing may happen",
            "the framework you need evidence for, if any",
            "whether you need a retest",
          ]}
        />
        <p>
          Then use the calculator. It returns a scope summary you can send for a proposal, not a
          price.
        </p>
        <p>
          <Link href={CALCULATOR} className={primaryButton}>Size your scope</Link>
        </p>
      </Section>

      <Section title="How to compare two quotes">
        <p>Put the same questions to every provider, including us.</p>
        <BulletList
          items={[
            "Is exploitation included, or only scanning?",
            "Who validates the findings?",
            "Is the retest included?",
            "What does the report contain?",
            "Which systems are excluded?",
          ]}
        />
        <p>Our answers:</p>
        <BulletList
          items={[
            "A penetration test includes the assessment and exploitation, which starts only after your approval.",
            "The method is automated testing plus expert validation.",
            "One-time work includes a retest.",
            "The report has an executive summary, scope and method, findings with evidence and fixes, and a mapping to standards such as OWASP Top 10, ISO 27001:2022 and PCI DSS.",
            "Only the assets you approve are tested, so anything else is excluded.",
          ]}
        />
        <p>
          See the <PageLink href="/services/penetration-testing">penetration testing service</PageLink>{" "}
          and <PageLink href="/pricing">how our pricing works</PageLink>.
        </p>
      </Section>

      <Section title="VAPT cost in the UAE, Egypt and Saudi Arabia" tone="tint">
        <p>
          The factors behind VAPT cost in the UAE are the same as in Egypt and Saudi Arabia. What can
          differ is the framework you need evidence for, and where our team works from: Dubai for the
          UAE, Cairo for Egypt, and remotely for Saudi Arabia.
        </p>
      </Section>

      <FaqSection
        items={[
          {
            question: "Does a VAPT cost more than a vulnerability scan?",
            answer: <p>It involves more work, because a test goes on to exploit findings, using automated testing plus expert validation.</p>,
          },
          {
            question: "Is a retest included?",
            answer: <p>Yes for one-time engagements. The annual assessment includes retest validation after you fix.</p>,
          },
          {
            question: "Is VAPT included in a managed SOC?",
            answer: (
              <p>
                In PurpleSOC, our <PageLink href="/services/managed-soc">managed SOC</PageLink>, the
                Detect package includes an annual external VAPT and Sentinel includes external and
                internal testing. Comply includes none.
              </p>
            ),
          },
        ]}
      />
      <ExposureCta title="See what is exposed before you size a test" />
    </main>
  );
}
