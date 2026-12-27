import {
  BulletList, ExposureCta, PageHero, PageJsonLd, PageLink, Section, pageMetadata, GuideText,
} from "@/components/page";
import ScopeCalculator from "./_components/ScopeCalculator";

const PATH = "/services/penetration-testing/calculator";
const DESCRIPTION =
  "Answer a few questions about your networks, applications and Active Directory, get a scope summary and send it for a written proposal.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Penetration Testing Cost Calculator: Size Your Scope",
  description: DESCRIPTION,
  ogTitle: "Penetration testing cost calculator",
  ogSubtitle: "Size your scope and send it for a proposal",
  category: "Penetration testing",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Penetration testing", url: "/services/penetration-testing" },
  { name: "Calculator", url: PATH },
];

export default function CalculatorPage() {
  const app = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Penetration testing cost calculator",
    description: DESCRIPTION,
  };

  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[app]} />
      <PageHero crumbs={crumbs} eyebrow="Scope tool" title="Penetration testing cost calculator" cta={false} secondary={null}>
        <p>
          This penetration testing cost calculator sizes your scope and returns no price. Scope is what
          decides the cost, so you get a summary of what you need, and the price comes in a written
          proposal.
        </p>
        <p className="text-base">
          It is part of our <PageLink href="/services/penetration-testing">penetration testing services</PageLink>.
        </p>
      </PageHero>

      <Section title="Describe your scope" tone="tint">
        <ScopeCalculator
          serviceTypeHelp={
            <GuideText href="/services/penetration-testing/vulnerability-assessment-vs-penetration-testing"><PageLink href="/services/penetration-testing/vulnerability-assessment-vs-penetration-testing">
              Vulnerability assessment vs penetration testing
            </PageLink>{" "}</GuideText>
          }
        />
      </Section>

      <Section title="What each answer changes">
        <BulletList
          items={[
            "Service type: whether weaknesses are only listed or also exploited, once or through the year.",
            "Network coverage and IP counts: how much there is to scan and validate.",
            "Applications and depth: how much manual work each one needs.",
            "Active Directory and extra sites: additional assessment and setup.",
            "Compliance requirement: what evidence the report has to support.",
          ]}
        />
        <p>
          The full explanation is in{" "}
          <PageLink href="/services/penetration-testing/vapt-cost">what a VAPT costs depends on</PageLink>.
        </p>
      </Section>

      <ExposureCta title="Not sure of your scope yet?">
        <p>
          The free external exposure report lists the subdomains and open services found from your domain name, which is a
          good place to start a scope. There is no commitment.
        </p>
      </ExposureCta>
    </main>
  );
}
