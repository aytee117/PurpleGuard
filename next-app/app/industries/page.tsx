import {
  CompareTable, ExposureCta, GuideByline, PageHero, PageJsonLd, PageLink, Section,
  pageMetadata, requirePublic,
} from "@/components/page";
import { collectionPageJsonLd } from "@/lib/json-ld";

const PATH = "/industries";
const DESCRIPTION =
  "Finance, healthcare, retail and hospitality: what attackers go after, the rules you will be asked about and the service to look at first.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Cybersecurity Solutions by Industry | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "Cybersecurity solutions by industry",
  ogSubtitle: "Finance, healthcare, retail and hospitality",
  category: "Industries",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Industries", url: PATH },
];

export default function IndustriesPage() {
  requirePublic(PATH);
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[
          collectionPageJsonLd({
            name: "Cybersecurity solutions by industry",
            description: DESCRIPTION,
            url: PATH,
            items: [
              { name: "Security for banks, fintech and insurers", url: "/industries/financial-services" },
              { name: "Security for healthcare", url: "/industries/healthcare" },
              { name: "Security for retail and hospitality", url: "/industries/retail-hospitality" },
            ],
          }),
        ]}
      />
      <PageHero crumbs={crumbs} eyebrow="Industries" title="Cybersecurity solutions by industry">
        <p>
          Our guides to cybersecurity solutions by industry cover three sectors: finance, healthcare,
          and retail and hospitality. The sector changes what an attacker wants, which rules you will
          be asked about and where to begin. Find your row, then open its guide.
        </p>
      </PageHero>
      <GuideByline path={PATH} />

      <Section title="Compare the three sectors" wide>
        <CompareTable
          caption="Sectors, targets, rules and first service"
          head={["Sector", "What attackers go after", "Rules you will be asked about", "First service to look at"]}
          rows={[
            [
              <PageLink key="f" href="/industries/financial-services">Security for banks, fintech and insurers</PageLink>,
              "Customer money, and the trust in your name: fake lender sites and apps.",
              "The Central Bank of Egypt framework, FRA Decision 139 of 2023 in Egypt and the SAMA Cyber Security Framework in Saudi Arabia.",
              "PurpleSentry Brand, which looks for look-alike domains, phishing sites and fake apps.",
            ],
            [
              <PageLink key="h" href="/industries/healthcare">Security for healthcare</PageLink>,
              "Patient records, connected medical devices and patient portals.",
              "ADHICS in Abu Dhabi, and the GAHAR accreditation standards for hospitals in Egypt.",
              "PurpleSentry Protect, for groups with patient portals.",
            ],
            [
              <PageLink key="r" href="/industries/retail-hospitality">Security for retail and hospitality</PageLink>,
              "Card payments and bookings, including fake booking pages.",
              "PCI DSS.",
              "PurpleSentry Brand. For a small site with up to 5 devices in the UAE or Egypt, Protect Micro.",
            ],
          ]}
        />
        <p className="max-w-3xl">
          If you are a Saudi institution supervised by SAMA, the framework asks for SAMA approval
          before material outsourcing or cloud use. Settle that before you take on an outside
          service.
        </p>
      </Section>

      <Section title="Your sector is not listed?" tone="tint">
        <p>
          We work with other organisations too. For professional services firms and manufacturers,
          PurpleSentry Watch is a sensible start: it watches for leaked credentials, dark web mentions
          and blacklisted IP addresses. A group with several subsidiaries is better served by
          PurpleSentry Protect, which adds monitoring of internet-facing assets and brand abuse.
        </p>
        <p>
          You can also browse <PageLink href="/services">our services</PageLink> or{" "}
          <PageLink href="/solutions">solutions by problem</PageLink>. If an audit is what brought you
          here, start with{" "}
          <PageLink href="/solutions/compliance-audit-readiness">compliance and audit readiness</PageLink>.
        </p>
      </Section>

      <ExposureCta title="One check that suits any sector">
        <p>
          The free external exposure report needs only your domain name. It shows what attackers can
          see from the internet, with no commitment.
        </p>
      </ExposureCta>
    </main>
  );
}
