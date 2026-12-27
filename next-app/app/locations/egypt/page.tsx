import {
  BulletList, CompareTable, ExposureCta, FaqSection, PageHero, PageJsonLd, PageLink, Section, SourceLink, pageMetadata, GuideText,
} from "@/components/page";
import { ORG_ID, WEBSITE_ID, serviceJsonLd } from "@/lib/json-ld";
import { isPublic } from "@/lib/site-routes";

const PATH = "/locations/egypt";
const URL = `https://www.purpleguard.io${PATH}`;
const DESCRIPTION =
  "A Cairo office, +20 101 229 0303. PurpleSOC is hosted in Egypt, so its data stays in Egypt. Free external exposure report.";
const HUB = "/solutions/compliance-audit-readiness";
const REGULATIONS = `${HUB}/egypt-cybersecurity-regulations`;

export const metadata = pageMetadata({
  path: PATH,
  title: "Managed Security Services in Egypt | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "Managed security services in Egypt",
  ogSubtitle: "Run from Cairo, PurpleSOC hosted in Egypt",
  category: "Egypt",
});

const crumbs = [{ name: "Home", url: "/" }, { name: "Egypt", url: PATH }];

const data = [
  { "@context": "https://schema.org", "@type": "WebPage", name: "Managed security services in Egypt", description: DESCRIPTION, url: URL, isPartOf: { "@id": WEBSITE_ID }, publisher: { "@id": ORG_ID } },
  {
    ...serviceJsonLd({ name: "Managed security services in Egypt", description: DESCRIPTION, url: PATH }),
    areaServed: { "@type": "Country", name: "Egypt" },
  },
  { "@context": "https://schema.org", "@type": "Place", "@id": "https://www.purpleguard.io/#office-cairo", url: URL },
];

export default function EgyptPage() {
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={data} />
      <PageHero crumbs={crumbs} eyebrow="Egypt" title="Managed security services in Egypt, run from Cairo"
        secondary={{ href: "tel:+201012290303", label: "Call Cairo: +20 101 229 0303" }}>
        <p>
          We provide managed security services in Egypt: a managed SOC, endpoint protection, external risk monitoring,
          penetration testing and managed security controls. PurpleSOC, our managed SOC, is hosted in Egypt.
        </p>
        <p>
          PurpleGuard Egypt was founded in 2024 and is part of MH-Enterprise. Call our Cairo office on{" "}
          <a href="tel:+201012290303" className="underline underline-offset-4">+20 101 229 0303</a>.
        </p>
      </PageHero>

      <Section title="A platform hosted in Egypt">
        <p>
          PurpleSOC runs on an Open XDR platform hosted at eFinance, so PurpleSOC data stays in Egypt. It reads logs from
          your firewalls, identity systems, servers, Microsoft 365 and endpoints.
        </p>
        <p>
          That statement is about PurpleSOC only. For other services, ask us about hosting when we scope them. See the{" "}
          <PageLink href="/services/managed-soc">managed SOC</PageLink> and{" "}
          <PageLink href="/services/managed-soc/mdr">managed detection and response</PageLink>.
        </p>
      </Section>

      <Section title="Cyber security in Egypt in 2026: what our monitoring shows" tone="tint">
        <p>
          PurpleGuard dark web monitoring counted 50 Egyptian
          organisations posted on ransomware and leak sites from January to November 2026. October was the peak, with 10.
        </p>
        <p>
          The <PageLink href="/reports/egypt-threat-report-2026">Egypt 2026 threat report</PageLink> is coming early 2027.
          To watch for your own name, see{" "}
          <PageLink href="/services/digital-risk-protection/dark-web-monitoring">dark web monitoring</PageLink>. To test
          your systems, read about <PageLink href="/blog/penetration-testing-egypt">penetration testing in Egypt</PageLink>.
        </p>
      </Section>

      <Section title="Evidence for FRA, CBE, NTRA and ISO 27001" wide>
        <p className="max-w-3xl">
          Can a cyber security company in Egypt help with your regulator? With evidence, yes. The Comply package of
          PurpleSOC produces a monthly report mapped to FRA and ISO 27001. For the other bodies our work is aligned to
          their requirements, without a mapped report.
        </p>
        <CompareTable
          caption="Egyptian regulators and standards, and what we provide"
          head={["Body or standard", "What it is", "What we provide"]}
          rows={[
            [<SourceLink key="fra" href="https://fra.gov.eg/en/">FRA</SourceLink>, "Financial Regulatory Authority, for non-banking financial activities", "Comply monthly report mapped to it"],
            ["ISO 27001", "Information security management standard", "Comply monthly report mapped to it"],
            ["CBE", "Central Bank of Egypt", "Aligned to"],
            ["NTRA", "National Telecom Regulatory Authority", "Aligned to"],
            [<SourceLink key="cert" href="https://egcert.eg/about-us/">EG-CERT</SourceLink>, "Egypt's computer emergency response team, part of NTRA", "Aligned to"],
          ]}
        />
        <p className="max-w-3xl">
          Background is under{" "}
          {isPublic(REGULATIONS) ? (
            <PageLink href={REGULATIONS}>Egypt&apos;s cybersecurity regulations</PageLink>
          ) : (
            <PageLink href={HUB}>compliance and audit readiness</PageLink>
          )}
          .
        </p>
      </Section>

      <Section title="Your team in Cairo" tone="tint">
        <p>
          Escalations come in Arabic from Cairo analysts during Egyptian
          business hours. Our analysts read Arabic content and Telegram.
        </p>
        <p>If you need analysts on duty 24/7, that is the Sentinel package.</p>
      </Section>

      <Section title="Comparing cybersecurity companies in Egypt">
        <p>When you shortlist cybersecurity companies in Egypt, ask each one four things.</p>
        <BulletList
          items={[
            "In which country are our logs hosted?",
            "Who answers in the middle of the night?",
            "Which regulator is the monthly report mapped to?",
            "Do you test our defences as well as monitor them?",
          ]}
        />
        <p><GuideText href="/services/how-to-choose-an-mssp">Our guide to <PageLink href="/services/how-to-choose-an-mssp">choosing an MSSP</PageLink> goes further.{" "}</GuideText>To reach us, see <PageLink href="/contact">our contact details</PageLink>.</p>
      </Section>

      <FaqSection items={[
        { question: "Does our data leave Egypt?", answer: <p>For PurpleSOC, no: the platform is hosted at eFinance in Egypt. For other services, ask us at scoping.</p> },
        {
          question: "Do you work with small companies?",
          answer: <p>Yes. PurpleSOC Comply gives a small team compliance evidence, and <PageLink href="/services/managed-infrastructure/small-office-security">Protect Micro</PageLink> is built for small offices.</p>,
        },
        { question: "Can we attend a session in Arabic first?", answer: <p>Yes. Our webinars are in Arabic; see <PageLink href="/events">events</PageLink>.</p> },
        { question: "Do you contract through an Egyptian company?", answer: <p>Yes. PurpleGuard Egypt works under Egyptian law.</p> },
      ]} />

      <ExposureCta title="Start from Cairo">
        <p>
          Call +20 101 229 0303 or write to hello@purpleguard.io. We can begin with a free report on what your company
          exposes to the internet.
        </p>
      </ExposureCta>
    </main>
  );
}
