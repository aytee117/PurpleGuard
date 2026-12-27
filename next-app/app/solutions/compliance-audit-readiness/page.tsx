import {
  CompareTable, ExposureCta, FaqSection, PageHero, PageJsonLd, PageLink, Section, SourceLink, pageMetadata,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";
import { isPublic } from "@/lib/site-routes";

const path = "/solutions/compliance-audit-readiness";
const description =
  "Monitoring records, mapped test reports and the frameworks we cover, for the UAE, Saudi Arabia and Egypt.";

export const metadata = pageMetadata({
  path,
  title: "Cybersecurity Compliance Services | PurpleGuard",
  description,
  ogTitle: "Cybersecurity compliance services",
  ogSubtitle: "Audit evidence from monitoring and testing",
  category: "Solutions",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Solutions", url: "/solutions" },
  { name: "Compliance and audit readiness", url: path },
];

const guide = (slug: string, name: string) => <PageLink href={`${path}/${slug}`}>{name}</PageLink>;
const none = "—";
// While the guides are held back, the table has no guide column.
const showGuides = isPublic(`${path}/nca-ecc`);
const NCA_ECC = "https://nca.gov.sa/en/regulatory-documents/controls-list/ecc/";

const frameworks = [
  [
    "UAE Information Assurance Regulation (TDRA)",
    "UAE",
    <>Government and critical entities; recommended for others (<SourceLink href="https://assets.u.ae/api/public/content/0375b824125b4796b0e4928f8ab3d3df?v=e0f902e5">UAE IA Regulation, TRA</SourceLink>)</>,
    guide("uae-information-assurance-standards", "UAE information assurance standards"),
  ],
  ["Abu Dhabi Healthcare Information and Cyber Security Standard (ADHICS)", "UAE (Abu Dhabi)", none, guide("adhics", "ADHICS")],
  [
    "NCA Essential Cybersecurity Controls (ECC)",
    "Saudi Arabia",
    <>Government bodies, their companies and private operators of critical national infrastructure (<SourceLink href={NCA_ECC}>NCA</SourceLink>)</>,
    guide("nca-ecc", "NCA ECC"),
  ],
  [
    "NCA Cloud Cybersecurity Controls (CCC) and Critical Systems Cybersecurity Controls (CSCC)",
    "Saudi Arabia",
    <>In-scope cloud providers and tenants; owners of critical systems (<SourceLink href="https://nca.gov.sa/en/regulatory-documents/controls-list/ccc/">CCC</SourceLink>, <SourceLink href="https://nca.gov.sa/ar/regulatory-documents/controls-list/cscc/">CSCC</SourceLink>)</>,
    guide("nca-ccc-cscc", "NCA CCC and CSCC"),
  ],
  [
    "SAMA Cyber Security Framework",
    "Saudi Arabia",
    <>Banks, insurers, financing companies, credit bureaus and financial market infrastructure (<SourceLink href="https://rulebook.sama.gov.sa/en/cyber-security-framework-2">SAMA Rulebook</SourceLink>)</>,
    guide("sama-cyber-security-framework", "SAMA framework"),
  ],
  [
    "FRA cybersecurity rules",
    "Egypt",
    <>Fintech use in non-bank finance, under Decision 139 of 2023 (<SourceLink href="https://fra.gov.eg/en/%D8%AA%D8%B4%D8%B1%D9%8A%D8%B9%D8%A7%D8%AA-%D8%AA%D9%83%D9%86%D9%88%D9%84%D9%88%D8%AC%D9%8A%D8%A7-%D8%A7%D9%84%D9%85%D8%A7%D9%84%D9%8A%D8%A9/">FRA</SourceLink>)</>,
    guide("egypt-cybersecurity-regulations", "Egypt regulations"),
  ],
  [
    "CBE Egyptian Financial Cybersecurity Framework",
    "Egypt",
    <>Entities licensed by the Central Bank of Egypt (<SourceLink href="https://www.cbe.org.eg/en/cybersecurity">CBE</SourceLink>)</>,
    guide("egypt-cybersecurity-regulations", "Egypt regulations"),
  ],
  ["NTRA and EG-CERT", "Egypt", none, guide("egypt-cybersecurity-regulations", "Egypt regulations")],
  ["ISO 27001", "International", none, guide("iso-27001", "ISO 27001")],
  ["NIST Cybersecurity Framework (CSF)", "International", none, guide("nist-csf", "NIST CSF")],
];

export default function ComplianceAuditReadinessPage() {
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[serviceJsonLd({ name: "Cybersecurity compliance support", description, url: path, category: "Cybersecurity compliance support" })]}
      />
      <PageHero crumbs={crumbs} eyebrow="Compliance" title="Cybersecurity compliance services and audit readiness">
        <p>
          Our cybersecurity compliance services supply controls and evidence from security operations and testing: monitoring
          records, incident reports and test findings mapped to known standards. We do not certify, audit or sign off
          compliance, and that decision stays with your certification body or regulator.
        </p>
      </PageHero>

      <Section id="evidence" title="Compliance and audit readiness: the evidence we help you produce" wide>
        <p className="max-w-3xl">
          Compliance and audit readiness often comes down to showing records. This is what we can help you show.
        </p>
        <CompareTable
          caption="Auditor requests and the deliverable that helps"
          head={["What auditors ask for", "What you receive", "Service"]}
          rows={[
            [
              "Evidence that systems are monitored",
              "Automated 24/7 detection, weekly analyst review and a monthly report mapped to FRA and ISO 27001, with guidance-only response",
              <PageLink key="comply" href="/services/managed-soc#packages">PurpleSOC Comply package</PageLink>,
            ],
            ["Logs", "30 days of searchable logs and a one-year archive, on every package. Some regulators require longer (the FRA, five years), so check before relying on it", "PurpleSOC"],
            [
              "Security testing results",
              "Findings mapped to OWASP Top 10, CWE, MITRE ATT&CK, ISO 27001:2022, SOC 2, NIST 800-53 and PCI DSS",
              <PageLink key="vapt" href="/services/penetration-testing">Penetration testing with mapped reports</PageLink>,
            ],
            ["Configuration checks", "A configuration review against CIS benchmarks", "PurpleVAPT"],
            ["Incident records", "Incident reports with root cause, timeline and containment", "PurpleSOC Detect or Sentinel (not Comply)"],
          ]}
        />
      </Section>

      <Section id="frameworks" title="Frameworks we cover" tone="tint" wide>
        <p className="max-w-3xl">
          Covering a framework means our work supports the controls it describes. It does not settle whether you satisfy it.
          Whether a framework binds you is for you and your regulator to confirm; <PageLink href="/contact">contact us</PageLink>{" "}
          to talk through your scope.
        </p>
        <CompareTable
          caption="Frameworks, markets and who they concern"
          head={["Framework", "Market", "Who it concerns", ...(showGuides ? ["Guide"] : [])]}
          rows={showGuides ? frameworks : frameworks.map((row) => row.slice(0, 3))}
        />
      </Section>

      <Section id="uae" title="Cybersecurity compliance in the UAE">
        <p>
          For cybersecurity compliance in the UAE, the usual starting points are the{" "}
          {guide("uae-information-assurance-standards", "UAE information assurance standards")}. Our testing
          and monitoring records can support your evidence.
        </p>
        <p>
          Healthcare entities in Abu Dhabi also look to ADHICS, where we help you prepare.{" "}
          {showGuides && <>Read about {guide("adhics", "ADHICS preparation")}. </>}
          Our Dubai office is your contact; see{" "}
          <PageLink href="/locations/uae">PurpleGuard in the UAE</PageLink>.
        </p>
      </Section>

      <Section id="saudi-arabia" title="Cybersecurity compliance in Saudi Arabia" tone="tint">
        <p>
          Cybersecurity compliance in Saudi Arabia usually turns on the NCA controls ({guide("nca-ecc", "ECC")},{" "}
          {guide("nca-ccc-cscc", "CCC and CSCC")}) or, for financial institutions, the{" "}
          {guide("sama-cyber-security-framework", "SAMA Cyber Security Framework")}. We serve the Kingdom remotely.
        </p>
        <p>
          One limit matters. ECC-2:2024 control 4-1-3-2 requires monitoring and operations centres that work by remote access
          to be fully located in Saudi Arabia. For government bodies, their affiliates and private operators of critical
          national infrastructure, we therefore do not offer PurpleSOC, MDR or managed EDR monitoring as a way to satisfy ECC.
          For systems classed as critical under CSCC, we do not offer monitoring: the 2026 controls (Arabic; our translation)
          bar remote access from outside the Kingdom and require national companies for managed services.
          For systems outside CSCC, testing and external risk monitoring can still support your evidence. Institutions regulated by SAMA should also
          check whether they need its approval before they outsource a service or move it to the cloud. See{" "}
          <PageLink href="/locations/saudi-arabia">PurpleGuard in Saudi Arabia</PageLink>.
        </p>
        {showGuides && <p>For Egypt, see {guide("egypt-cybersecurity-regulations", "our guide to Egypt’s cybersecurity regulations")}.</p>}
      </Section>

      <Section id="responsibility" title="What stays with you and your auditor">
        <p>
          You own your policies, your risk decisions and the scope of the audit. A certification body or regulator decides the
          outcome. We do not certify, audit or sign off compliance; we run security services and hand you the records they
          produce.
        </p>
      </Section>

      <FaqSection
        items={[
          {
            question: "What is cybersecurity compliance?",
            answer: <p>Following the security obligations that apply to you, from law, regulators, contracts or a standard you adopt, and being able to show it.</p>,
          },
          {
            question: "Will your service make us compliant?",
            answer: <p>No. It supports controls and evidence.</p>,
          },
          {
            question: "Which PurpleSOC package fits an audit need?",
            answer: (
              <p>
                Comply is built around evidence. If you also need incident reports or approved response, look at Detect. See
                the <PageLink href="/services/managed-soc#packages">PurpleSOC packages</PageLink>. Entities bound by ECC should
                read the Saudi limit above first.
              </p>
            ),
          },
          {
            question: "Do you issue ISO 27001 certificates?",
            answer: <p>No. Certificates come from certification bodies.</p>,
          },
          {
            question: "How long does it take to be ready?",
            answer: <p>It depends on your scope and where you stand today.</p>,
          },
        ]}
      />
      <ExposureCta>
        <p>
          The free external exposure report shows what is visible from the internet: leaked credentials, exposed systems, and
          email, DNS, certificate and website settings. We go through it in a 30-minute meeting. It is not a compliance check.
        </p>
      </ExposureCta>
    </main>
  );
}
