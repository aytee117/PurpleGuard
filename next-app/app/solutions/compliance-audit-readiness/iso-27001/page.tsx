import {
  CompareTable, ExposureCta, FaqSection, GuideByline, PageHero, PageJsonLd, PageLink,
  Section, guideJsonLd, pageMetadata, requirePublic,
} from "@/components/page";
import { H3, InlineCta, Sources, hubCrumbs } from "../_components/guide-parts";

const path = "/solutions/compliance-audit-readiness/iso-27001";
const title = "ISO 27001 Compliance: Requirements, Evidence | PurpleGuard";
const description =
  "What ISO/IEC 27001:2022 asks of you, what changed from 2013 and which evidence monitoring and penetration testing can give an auditor.";
const headline = "ISO 27001 compliance: requirements and evidence";

export const metadata = pageMetadata({
  path, title, description,
  ogTitle: "ISO 27001 compliance", ogSubtitle: "Requirements and evidence", category: "Guide",
});

export default function Iso27001Guide() {
  requirePublic(path);
  const crumbs = hubCrumbs("ISO 27001", path);
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path, headline, description })]} />
      <PageHero crumbs={crumbs} eyebrow="Standard guide" title={headline}>
        <p>
          ISO 27001 compliance means running an information security management system (ISMS) that does what
          ISO/IEC 27001:2022 requires: you establish it, implement it, maintain it and keep improving it, with risk
          assessment and risk treatment at its core. It applies to organisations of any type, size or nature.
        </p>
      </PageHero>
      <GuideByline path={path} />

      <Section title="ISO 27001 requirements: clauses 4 to 10 and Annex A" wide>
        <p className="max-w-3xl">
          The ISO 27001 requirements sit in clauses 4 to 10. None of them may be excluded if you claim conformity. Annex
          A is a reference set of controls you compare your own against.
        </p>
        <H3>The management system clauses</H3>
        <CompareTable
          caption="Selected requirements in clauses 4 to 10"
          head={["Clause", "What you must do"]}
          rows={[
            ["4 to 10", "Meet every requirement. No exclusions when claiming conformity"],
            ["6.1.3 c)", "Compare the controls you chose with Annex A"],
            ["6.1.3 d)", "Produce a Statement of Applicability"],
            ["6.3", "Plan changes to the ISMS. New in the 2022 edition"],
            ["9.2", "Run internal audits"],
            ["9.3", "Hold management reviews"],
            ["10", "Improve the system and deal with what is not working"],
          ]}
        />
        <H3>Annex A</H3>
        <p className="max-w-3xl">
          The controls in Annex A come from ISO/IEC 27002:2022. There are 93 of them in 4 groups, down from 114 in 14 in
          the earlier edition. Work from a licensed copy of the standard for the wording of each control.
        </p>
      </Section>

      <Section title="Is the 2013 edition still valid?" tone="tint">
        <p>
          Plan on the 2022 edition. Certified organisations had until 31 October 2025, 36 months after publication, to
          move to ISO/IEC 27001:2022.
        </p>
      </Section>

      <Section title="What evidence do monitoring and testing give an auditor?" wide>
        <p className="max-w-3xl">
          Operational records show that controls work, not only that they are written down. The Annex A references below
          follow the Central Bank of Egypt’s published control mapping to ISO 27001:2022, not our own.
        </p>
        <CompareTable
          caption="Annex A references, evidence and services"
          head={["Annex A", "What an auditor may ask to see", "Service", "Deliverable"]}
          rows={[
            ["A.8.15, A.8.16", "Log collection, real-time monitoring and SIEM records", <PageLink key="s" href="/services/managed-soc#packages">PurpleSOC Comply package</PageLink>, "ISO-mapped monthly report, weekly analyst review and 24/7 automated detection"],
            ["A.8.8", "Vulnerability and penetration test results, and what was fixed", <PageLink key="v" href="/services/penetration-testing">Penetration testing mapped to ISO 27001</PageLink>, "Findings mapped to ISO 27001:2022 Annex A"],
            ["A.5.24 to A.5.26", "Incident planning, categorisation and response records", "PurpleSOC Detect and Sentinel", "Incident reports with root cause, timeline and containment"],
            ["A.5.7", "Threat intelligence and what you did with it", <PageLink key="d" href="/services/digital-risk-protection">PurpleSentry</PageLink>, "Intelligence on your own external exposure"],
          ]}
        />
        <p className="max-w-3xl">
          For secure configuration, a <PageLink href="/services/penetration-testing#configuration-review">configuration review</PageLink>{" "}
          checks your systems against CIS benchmarks. What an auditor accepts is the auditor’s decision.
        </p>
        <InlineCta>Before you test controls, see what is exposed. The free report starts from your domain name.</InlineCta>
      </Section>

      <Section title="What a security provider cannot do for you" tone="tint">
        <p>
          The ISMS scope, risk decisions, policies, Statement of Applicability, internal audit and management review
          belong to your organisation. Certification comes from an accredited certification body.
        </p>
        <p>
          PurpleGuard is not a certification body and does not issue certificates. Our services do not by themselves make
          your organisation conform to the standard.
        </p>
      </Section>

      <FaqSection items={[
        {
          question: "Is ISO 27001 mandatory in the UAE, Egypt or Saudi Arabia?",
          answer: (
            <p>
              It is an international standard, and some regulators build on it. The Central Bank of Egypt lists it among
              the core standards behind its framework; see{" "}
              <PageLink href="/solutions/compliance-audit-readiness/egypt-cybersecurity-regulations">Egypt’s cybersecurity regulations</PageLink>.
              Check your contracts and your regulator.
            </p>
          ),
        },
        {
          question: "ISO 27001 or NIST CSF?",
          answer: (
            <p>
              One sets requirements for a management system, the other describes outcomes. Compare them in our{" "}
              <PageLink href="/solutions/compliance-audit-readiness/nist-csf">NIST CSF</PageLink> guide.
            </p>
          ),
        },
        { question: "Do you issue ISO 27001 certificates?", answer: <p>No.</p> },
        { question: "How long does it take?", answer: <p>It depends on the scope you set and where you start.</p> },
      ]} />

      <Sources items={[
        { title: "ISO/IEC 27001:2022, edition 3.0 (IEC webstore)", detail: "Published 25 October 2022. The standard is a paid document; we describe it and do not quote it.", href: "https://webstore.iec.ch/en/publication/79694" },
        { title: "IAF MD 26:2023, Issue 2: transition requirements for ISO/IEC 27001:2022", detail: "International Accreditation Forum, 15 February 2023.", href: "https://iaf.nu/iaf_system/uploads/documents/IAF_MD26_Issue_2_15012023.pdf" },
        { title: "Egyptian Financial Cybersecurity Framework, version 2.0, Appendix A", detail: "Central Bank of Egypt, July 2026.", href: "https://www.cbe.org.eg/-/media/project/cbe/page-content/rich-text/cybersecurity/cbe_eg-fincsf-v2,-d-,0_-2026.pdf" },
      ]} />

      <ExposureCta title="Find your external weak spots">
        <p>
          The free external exposure report shows exposed services and leaked credentials, a useful input to your risk
          assessment. It is not an ISO 27001 audit.
        </p>
      </ExposureCta>
    </main>
  );
}
