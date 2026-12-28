import {
  CompareTable, ExposureCta, FaqSection, GuideByline, PageHero, PageJsonLd, PageLink,
  Section, SourceLink, guideJsonLd, pageMetadata, requirePublic,
} from "@/components/page";
import { H3, InlineCta, Sources, SupportTable, hubCrumbs } from "../_components/guide-parts";

const path = "/solutions/compliance-audit-readiness/sama-cyber-security-framework";
const title = "SAMA Cyber Security Framework Explained | PurpleGuard";
const description =
  "The SAMA framework explained: who it binds, maturity level 3, the four domains, monitoring and incident duties, and approvals.";
const headline = "SAMA Cyber Security Framework";
const source = "https://rulebook.sama.gov.sa/en/cyber-security-framework-2";

export const metadata = pageMetadata({
  path, title, description,
  ogTitle: "SAMA Cyber Security Framework", ogSubtitle: "Scope, maturity and operations", category: "Guide",
});

export default function SamaFrameworkGuide() {
  requirePublic(path);
  const crumbs = hubCrumbs("SAMA Cyber Security Framework", path);
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path, headline, description })]} />
      <PageHero crumbs={crumbs} eyebrow="Saudi Arabia" title={headline}>
        <p>
          The SAMA Cyber Security Framework is the cybersecurity rulebook that the Saudi Central Bank sets for the
          institutions it regulates, which “must adopt the Framework”. Issued under circular 381000091275 of 24 May 2017,
          it is marked in force. It draws on SAMA requirements and on standards such as NIST, ISF, ISO, BASEL and PCI.
        </p>
      </PageHero>
      <GuideByline path={path} />

      <Section title="Who must follow the SAMA cybersecurity framework?">
        <p>
          The SAMA cybersecurity framework applies to banks, insurance and reinsurance companies, financing companies
          and credit bureaus operating in Saudi Arabia, and to the financial market infrastructure. The Rulebook’s scope
          line also lists payment systems and payment service providers, and the regulatory sandbox.
        </p>
        <p>All domains apply to banks. For other financial institutions there are exceptions:</p>
        <ul className="list-disc space-y-2 pl-6 marker:text-[#6633cc]">
          <li>Subdomain 3.2.3, compliance with industry standards, is excluded. PCI or SWIFT controls still apply where you handle cardholder data or SWIFT services.</li>
          <li>Subdomain 3.3.12, payment systems, is excluded.</li>
          <li>Subdomain 3.3.13, electronic banking services, is excluded. If you offer online services to customers, you still need multi-factor authentication.</li>
        </ul>
      </Section>

      <Section title="SAMA CSF structure: four domains" tone="tint" wide>
        <p className="max-w-3xl">
          “SAMA CSF” here means SAMA’s framework, not the{" "}
          <PageLink href="/solutions/compliance-audit-readiness/nist-csf">NIST CSF</PageLink>. It has four domains.
        </p>
        <CompareTable
          caption="The four domains of the SAMA framework"
          head={["Domain", "Purpose", "Subdomains"]}
          rows={[
            ["3.1 Leadership and Governance", "Who is accountable, and on what strategy and policy", "Governance, strategy, policy, roles, projects, awareness, training"],
            ["3.2 Risk Management and Compliance", "How risk and obligations are managed and checked", "Risk management, regulatory and industry compliance, reviews, audits"],
            ["3.3 Operations and Technology", "The controls that run day to day", "17 subdomains, from identity and application security to event, incident, threat and vulnerability management"],
            ["3.4 Third Party Cyber Security", "Control over suppliers", "Contracts and vendors, outsourcing, cloud computing"],
          ]}
        />
        <p className="max-w-3xl">
          The framework is principle-based. If a control cannot be applied, you consider compensating controls, accept
          the risk internally and request a formal waiver from SAMA.
        </p>
      </Section>

      <Section title="Which maturity level does SAMA expect?" wide>
        <p className="max-w-3xl">
          Member organisations should operate at maturity level 3 or higher. To reach level 3, 4 or 5 you must first
          meet all criteria of the levels below.
        </p>
        <CompareTable
          caption="SAMA maturity levels"
          head={["Level", "Name", "In short"]}
          rows={[
            ["0", "Non-existent", "No documentation and no controls in place"],
            ["1", "Ad-hoc", "Controls partly defined and applied inconsistently"],
            ["2", "Repeatable but informal", "A standard practice exists but is not formally defined or approved"],
            ["3", "Structured and formalized", "Controls defined, approved, implemented and monitored, with evidence and key performance indicators"],
            ["4", "Managed and measurable", "Effectiveness measured periodically, with key risk indicators"],
            ["5", "Adaptive", "Continuous improvement, tied to enterprise risk management"],
          ]}
        />
        <p className="max-w-3xl">
          Level 4 carries an additional requirement for banks under circular 29814/67. Read it in the{" "}
          <SourceLink href={source}>SAMA Rulebook</SourceLink>.
        </p>
      </Section>

      <Section title="What SAMA asks of monitoring, incidents and testing" tone="tint" wide>
        <CompareTable
          caption="Operational requirements by subdomain"
          head={["Subdomain", "What your operations have to show"]}
          rows={[
            ["3.2.4 Cyber security review", "Annual review and penetration tests of customer and internet-facing services"],
            ["3.3.14 Event management", "A designated security operations centre team, resources for 24x7 monitoring, SIEM, adequately protected logs and independent periodic testing of the centre, such as red teaming"],
            ["3.3.15 Incident management", "Inform SAMA IT Risk Supervision immediately of a medium or high incident, obtain its no objection before any media contact, and submit a formal report after operations resume"],
            ["3.3.16 Threat management", "Threat intelligence from internal and external sources"],
            ["3.3.17 Vulnerability management", "Risk-based vulnerability scans, classification and defined timelines to mitigate each class"],
          ]}
        />
        <H3>Online banking: brand protection and takedowns</H3>
        <p className="max-w-3xl">
          Subdomain 3.3.13 expects brand protection measures for online services, including social media. For online and
          mobile banking it also expects detection and takedown of malicious apps and websites.
        </p>
      </Section>

      <Section title="Before you outsource security or use cloud services">
        <p>
          SAMA’s approval comes first. You need it before material outsourcing (3.4.2). Before using hybrid or public
          cloud services you need a cybersecurity risk assessment and SAMA’s approval (3.4.3). In principle only cloud
          services located in Saudi Arabia should be used; anything else needs SAMA’s explicit approval. You also need
          the right to review and audit the provider.
        </p>
        <p>
          PurpleGuard serves Saudi Arabia remotely and has no office there. Your institution decides with SAMA whether a
          remote service is possible.
        </p>
      </Section>

      <Section title="Where PurpleGuard supports this work" tone="tint" wide>
        <SupportTable
          caption="SAMA subdomains and PurpleGuard services"
          head={["SAMA subdomain", "Service", "What you receive"]}
          reviewedBy="SAMA"
          rows={[
            ["3.3.13 Brand protection", <PageLink key="b" href="/services/digital-risk-protection/brand-protection">Brand protection and takedowns</PageLink>, "PurpleSentry Brand: look-alike domains, phishing sites, social impersonation, fake apps and takedowns"],
            ["3.3.16 Threat management", <PageLink key="d" href="/services/digital-risk-protection">PurpleSentry</PageLink>, "Leaked credentials and dark web mentions, as one external intelligence source"],
            ["3.2.4 Annual review and penetration tests; 3.3.14 testing of the operations centre", <><PageLink href="/services/penetration-testing">Penetration testing</PageLink> and <PageLink href="/services/penetration-testing/red-teaming">red teaming</PageLink></>, "Findings, evidence and fixes from our testers"],
            ["3.3.14 and 3.3.15 Events and incidents", <PageLink key="m" href="/services/managed-soc">Managed SOC (PurpleSOC)</PageLink>, "Detection; incident reports on Detect and Sentinel; 24/7 analysts in the Sentinel package only. It is a remote service: SAMA approval is needed before material outsourcing or cloud use, and you decide with SAMA whether it is possible"],
          ]}
        />
        <p className="max-w-3xl">
          For sector context, see <PageLink href="/industries/financial-services">security for banks and fintechs</PageLink>,{" "}
          <PageLink href="/solutions/compliance-audit-readiness/nca-ecc">NCA ECC</PageLink> and{" "}
          <PageLink href="/locations/saudi-arabia">PurpleGuard in Saudi Arabia</PageLink>.
        </p>
        <InlineCta>See which of your services, look-alike domains and credentials are visible from the internet.</InlineCta>
      </Section>

      <FaqSection items={[
        {
          question: "Does the framework apply to fintechs?",
          answer: <p>The Rulebook’s scope line lists payment service providers and the regulatory sandbox. Confirm what your licence requires with SAMA.</p>,
        },
        {
          question: "How does SAMA check it?",
          answer: <p>Through a periodic self-assessment based on a questionnaire, which SAMA reviews and audits to determine the level of compliance and maturity.</p>,
        },
        {
          question: "Is SAMA CSF the same as NIST CSF?",
          answer: <p>No. NIST is one of the standards SAMA’s framework draws on.</p>,
        },
      ]} />

      <Sources items={[
        { title: "Cyber Security Framework, SAMA Rulebook", detail: "Circular 381000091275 of 24 May 2017 (28/8/1438H), status in force.", href: source },
      ]} />

      <ExposureCta title="Start with what an attacker sees">
        <p>
          The free external exposure report covers exposed services, leaked credentials and look-alike domains. It does
          not score your SAMA maturity.
        </p>
      </ExposureCta>
    </main>
  );
}
