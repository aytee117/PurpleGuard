import {
  BulletList, CompareTable, ExposureCta, FaqSection, GuideByline, PageHero, PageJsonLd, PageLink,
  Section, guideJsonLd, pageMetadata, requirePublic,
} from "@/components/page";
import { InlineCta, Sources, SupportTable, hubCrumbs } from "../_components/guide-parts";

const path = "/solutions/compliance-audit-readiness/nca-ecc";
const title = "NCA ECC-2:2024 Explained: Scope and Controls | PurpleGuard";
const description =
  "NCA ECC-2:2024 explained: who it applies to in Saudi Arabia, its four domains, what changed from 2018 and the evidence to keep.";
const headline = "NCA ECC: the Essential Cybersecurity Controls";

export const metadata = pageMetadata({
  path, title, description,
  ogTitle: "NCA ECC-2:2024 explained", ogSubtitle: "Scope, domains and evidence", category: "Guide",
});

export default function NcaEccGuide() {
  requirePublic(path);
  const crumbs = hubCrumbs("NCA ECC", path);
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path, headline, description })]} />
      <PageHero crumbs={crumbs} eyebrow="Saudi Arabia" title={headline}>
        <p>
          NCA ECC is the set of minimum cybersecurity requirements issued by Saudi Arabia’s National Cybersecurity
          Authority. The current version is ECC-2:2024, which replaced ECC-1:2018. Cloud and critical systems have
          further rules, covered in our guide to the{" "}
          <PageLink href="/solutions/compliance-audit-readiness/nca-ccc-cscc">NCA cloud and critical systems controls</PageLink>.
        </p>
      </PageHero>
      <GuideByline path={path} />

      <Section title="Who the NCA Essential Cybersecurity Controls apply to">
        <p>The NCA essential cybersecurity controls bind two groups:</p>
        <BulletList items={[
          "Government agencies in Saudi Arabia, with their affiliated companies and entities, inside and outside the Kingdom.",
          "Private sector entities that own, operate or host Critical National Infrastructure.",
        ]} />
        <p>
          Every other entity in the Kingdom is “strongly encouraged” to use them. Each entity applies the controls that
          are relevant to its business. The cloud computing and hosting controls (subdomain 4-2) bind entities that use,
          or plan to use, cloud or hosting services.
        </p>
      </Section>

      <Section title="ECC structure: domains and controls" tone="tint" wide>
        <p className="max-w-3xl">
          The NCA ECC requirements are grouped into 4 main domains and 28 subdomains, holding 108 main controls and 92
          subcontrols.
        </p>
        <CompareTable
          caption="The four ECC-2:2024 domains"
          head={["Domain", "What it covers", "Example subdomains"]}
          rows={[
            ["1. Governance", "Strategy, management, roles, risk, audit, people and awareness (1-1 to 1-10)", "Risk management, periodical review and audit"],
            ["2. Defence", "Technical protection and operations (2-1 to 2-15)", "Identity and access, vulnerability management, event logs and monitoring"],
            ["3. Resilience", "Cybersecurity within business continuity (3-1)", "Incident response and disaster recovery plans"],
            ["4. Third party and cloud", "Outsourcing, managed services, cloud and hosting (4-1, 4-2)", "Third-party cybersecurity"],
          ]}
        />
      </Section>

      <Section title="What changed from ECC-1:2018 to ECC-2:2024">
        <p>A gap analysis made against the 2018 text needs another pass. The main changes are these:</p>
        <BulletList items={[
          "The industrial control systems domain was removed. Those controls moved to the Operational Technology Cybersecurity Controls (OTCC).",
          "All cybersecurity positions are to be filled by full-time, qualified Saudi professionals (1-2-2).",
          "Email domain validation now names SPF, DKIM and DMARC (2-4-3-5).",
          "Protection against distributed denial of service attacks was added (2-5-3-9).",
          "Data localisation controls were removed. Entities are referred to the National Data Management Office before acting on localisation.",
        ]} />
      </Section>

      <Section title="Controls that need continuous evidence" tone="tint" wide>
        <p className="max-w-3xl">
          Some controls are not finished when the policy is signed. They produce recurring work, and you need the records
          to show it.
        </p>
        <CompareTable
          caption="ECC-2:2024 controls with recurring evidence"
          head={["Control", "What it asks", "Evidence to keep"]}
          rows={[
            ["2-10-3", "Periodic vulnerability assessment, classification by severity, remediation and patch management", "Scan results, severity ratings, patch and test records"],
            ["2-11-3", "Periodic penetration tests covering all internet-facing services", "Scope, test reports and remediation records"],
            ["2-12-3", "Event logs, SIEM, continuous monitoring and log retention of at least 12 months", "Log source list, alert records, retention settings"],
            ["2-13-3", "Response plans, incident classification, reporting to the NCA and threat intelligence feeds", "Plans, incident records, reports sent, intelligence received"],
            ["2-15-3", "A web application firewall among the protections for external web applications", "Firewall policy and review records"],
            ["1-8-2", "Review and audit of the controls by parties independent of the cybersecurity department", "Audit scope, findings and remediation plan"],
          ]}
        />
        <p className="text-base text-slate-600">
          The evidence column is our suggestion. The control text sets the requirement.
        </p>
      </Section>

      <Section title="Can you outsource monitoring under NCA ECC?">
        <p>
          Yes, with conditions that bind the provider. Before signing with an IT or cybersecurity outsourcing or managed
          services provider, you must assess the risk and have mitigating controls in place (4-1-3-1).
        </p>
        <p>
          Control 4-1-3-2 goes further. Cybersecurity managed service centres for monitoring and operations that work
          through remote access must be <strong>fully located in the Kingdom of Saudi Arabia</strong>.
        </p>
        <p>
          PurpleGuard serves Saudi Arabia remotely and has no office there. We therefore do not offer remote monitoring
          as aligned to this control for entities in the ECC scope.
        </p>
      </Section>

      <Section title="Where PurpleGuard can support your work" tone="tint" wide>
        <SupportTable
          caption="PurpleGuard services that can support ECC evidence"
          reviewedBy="The NCA"
          rows={[
            ["2-10 and 2-11: vulnerability and penetration testing", <PageLink key="v" href="/services/penetration-testing">Penetration testing</PageLink>, "Test reports with findings and fixes. They map findings to ISO 27001 and NIST 800-53, not to ECC."],
            ["2-13-3-5: collecting and handling threat intelligence", <PageLink key="s" href="/services/digital-risk-protection">Digital risk protection</PageLink>, "Triaged alerts on external threats to your organisation, with no installation."],
          ]}
        />
        <p className="max-w-3xl">
          Your entity decides whether a service fits its scope and confirms that with the NCA where needed. Critical
          systems carry stricter rules on remote access and national providers, and we do not offer services on them.
          Read more about <PageLink href="/locations/saudi-arabia">PurpleGuard in Saudi Arabia</PageLink>. If you are a
          financial institution, the <PageLink href="/solutions/compliance-audit-readiness/sama-cyber-security-framework">SAMA framework</PageLink>{" "}
          also applies.
        </p>
        <InlineCta>
          Start with what is visible from outside. The free report shows internet-facing exposure. It does not measure
          your ECC status.
        </InlineCta>
      </Section>

      <Section title="How the NCA checks compliance">
        <p>
          The NCA evaluates entities through more than one route: self-assessment, periodic reports from a compliance
          tool and field audit visits, as it sees appropriate. The ECC document says the NCA will issue an ECC-2:2024
          Assessment and Compliance Tool for this.
        </p>
      </Section>

      <FaqSection items={[
        {
          question: "Is NCA ECC mandatory for private companies?",
          answer: <p>It binds private entities that own, operate or host Critical National Infrastructure. Other private companies are encouraged to use it.</p>,
        },
        {
          question: "How long must logs be kept under ECC?",
          answer: (
            <p>
              At least 12 months (2-12-3-5). Critical systems have a longer rule, explained in the{" "}
              <PageLink href="/solutions/compliance-audit-readiness/nca-ccc-cscc#cscc">critical systems controls</PageLink>.
            </p>
          ),
        },
      ]} />

      <Sources items={[
        { title: "Essential Cybersecurity Controls, ECC-2:2024 (English)", detail: "National Cybersecurity Authority. The document states that the Arabic version is binding.", href: "https://cdn.nca.gov.sa/api/files/public/upload/86e09090-44e4-481f-bc28-355673607654_ECC--2024-EN.pdf" },
        { title: "Essential Cybersecurity Controls, ECC-2:2024 (Arabic, binding)", detail: "National Cybersecurity Authority.", href: "https://cdn.nca.gov.sa/api/files/public/upload/29a9e86a-595f-4af9-8db5-88715a458a14_ECC-2-2024---NCA.pdf" },
        { title: "NCA page for the controls, with the implementation guide", detail: "Page dated 31 July 2025, last updated 19 July 2026.", href: "https://nca.gov.sa/en/regulatory-documents/controls-list/ecc/" },
      ]} />

      <ExposureCta title="Check your internet-facing exposure first">
        <p>
          The free external exposure report lists what can be seen from the internet about your organisation. Use it as
          one input to your own ECC work. It is not an assessment against the controls.
        </p>
      </ExposureCta>
    </main>
  );
}
