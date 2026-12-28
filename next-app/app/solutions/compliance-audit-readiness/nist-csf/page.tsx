import {
  CompareTable, ExposureCta, FaqSection, GuideByline, PageHero, PageJsonLd, PageLink,
  Section, Timeline, guideJsonLd, pageMetadata, requirePublic,
} from "@/components/page";
import { InlineCta, Sources, SupportTable, hubCrumbs } from "../_components/guide-parts";

const path = "/solutions/compliance-audit-readiness/nist-csf";
const title = "NIST Cybersecurity Framework (CSF 2.0) Guide | PurpleGuard";
const description =
  "NIST CSF 2.0 for UAE, Egyptian and Saudi teams: six functions, Profiles and Tiers, local rules and which services map where.";
const headline = "NIST Cybersecurity Framework 2.0";

export const metadata = pageMetadata({
  path, title, description,
  ogTitle: "NIST Cybersecurity Framework 2.0", ogSubtitle: "Functions, Profiles and Tiers", category: "Guide",
});

export default function NistCsfGuide() {
  requirePublic(path);
  const crumbs = hubCrumbs("NIST CSF", path);
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path, headline, description })]} />
      <PageHero crumbs={crumbs} eyebrow="Framework guide" title={headline}>
        <p>
          The NIST Cybersecurity Framework is guidance from the US National Institute of Standards and Technology for
          organisations of any size, sector or maturity. It is a set of cybersecurity outcomes. It does not prescribe how
          you reach them. The current version is 2.0, published on 26 February 2024.
        </p>
      </PageHero>
      <GuideByline path={path} />

      <Section title="The six functions of NIST CSF 2.0" wide>
        <p className="max-w-3xl">
          The NIST CSF Core has six functions. Govern sits at the centre and informs the other five. They are not a
          checklist, and their order does not set a sequence.
        </p>
        <CompareTable
          caption="NIST CSF 2.0 functions and categories"
          head={["Function", "Question it answers", "Categories"]}
          rows={[
            ["Govern (GV)", "What are our cybersecurity strategy, expectations and policy, and are they overseen?", "GV.OC context, GV.RM risk strategy, GV.RR roles, GV.PO policy, GV.OV oversight, GV.SC supply chain"],
            ["Identify (ID)", "What are our current cybersecurity risks?", "ID.AM asset management, ID.RA risk assessment, ID.IM improvement"],
            ["Protect (PR)", "What safeguards manage those risks?", "PR.AA identity and access, PR.AT awareness, PR.DS data security, PR.PS platform security, PR.IR infrastructure resilience"],
            ["Detect (DE)", "How do we find and analyse attacks?", "DE.CM continuous monitoring, DE.AE adverse event analysis"],
            ["Respond (RS)", "What do we do about an incident?", "RS.MA incident management, RS.AN analysis, RS.CO reporting, RS.MI mitigation"],
            ["Recover (RC)", "How do we restore assets and operations?", "RC.RP recovery execution, RC.CO recovery communication"],
          ]}
        />
      </Section>

      <Section title="Profiles and Tiers: how you measure where you are" tone="tint" wide>
        <p className="max-w-3xl">
          A Current Profile records the outcomes you achieve now. A Target Profile records the ones you want. A Community
          Profile is a published baseline for a shared interest, which you can use to start your target. NIST sets out
          five steps:
        </p>
        <Timeline steps={[
          { title: "Scope the Profile", text: "Decide what it covers and why." },
          { title: "Gather information", text: "Collect policies, risk priorities, tools and standards already in use." },
          { title: "Create the Profile", text: "Record current and target outcomes." },
          { title: "Analyse the gaps", text: "Compare the two and plan the actions, in priority order." },
          { title: "Implement and update", loop: true, text: "Carry out the plan and keep the Profile current." },
        ]} />
        <p className="max-w-3xl">
          Tiers run from Partial (1) through Risk Informed (2) and Repeatable (3) to Adaptive (4). They describe how
          rigorous your risk governance and management practices are.
        </p>
      </Section>

      <Section title="How NIST CSF relates to rules in Egypt, Saudi Arabia and the UAE">
        <p>
          The framework is not country-specific, but local regulators use it. The Central Bank of Egypt lists NIST CSF
          among the standards its financial cybersecurity framework draws on, and maps its controls to it. See{" "}
          <PageLink href="/solutions/compliance-audit-readiness/egypt-cybersecurity-regulations">cybersecurity regulations in Egypt</PageLink>.
        </p>
        <p>
          SAMA says its framework is based on its own requirements and on standards such as NIST. See the{" "}
          <PageLink href="/solutions/compliance-audit-readiness/sama-cyber-security-framework">SAMA framework</PageLink>.
        </p>
        <p>
          In the UAE, the Information Assurance Regulation lists NIST SP 800-53 Revision 4 among its inputs, not the CSF.
          Do not treat work done for one as covering the other.
        </p>
      </Section>

      <Section title="Mapping managed services to the functions" tone="tint" wide>
        <SupportTable
          caption="PurpleGuard services by NIST CSF function"
          head={["Function", "Service and what you receive", "What stays with you"]}
          reviewedBy="NIST"
          rows={[
            ["Govern", "Stays with the organisation", "Strategy, roles, policy, risk appetite and oversight"],
            ["Identify", <>Free External Exposure Report; PurpleSentry Protect for internet-facing assets; <PageLink key="v" href="/services/penetration-testing">penetration testing</PageLink> findings</>, "The full asset inventory and the risk decisions"],
            ["Protect", <><PageLink key="m" href="/services/managed-infrastructure">Managed security controls</PageLink>: firewall, web application firewall, email security, identity and endpoint management</>, "Access approvals, data classification and staff awareness"],
            ["Detect", <><PageLink key="s" href="/services/managed-soc">Managed SOC</PageLink> (PurpleSOC), PurpleSOC Endpoint and PurpleSentry: alerts and incident notifications</>, "Deciding which systems and logs are in scope"],
            ["Respond", "PurpleSOC Detect (action after your approval) and Sentinel (pre-authorised action)", "Business decisions and external notifications"],
            ["Recover", <><PageLink key="r" href="/services/managed-infrastructure/backup-disaster-recovery">Managed backup and disaster recovery</PageLink></>, "Recovery priorities and communication"],
          ]}
        />
        <p className="max-w-3xl">
          Penetration test reports from PurpleGuard map findings to NIST 800-53, not to the CSF.
        </p>
        <InlineCta>
          The free report is a first input for the Identify part of a Current Profile: what is visible from the internet.
        </InlineCta>
      </Section>

      <FaqSection items={[
        {
          question: "Is NIST CSF mandatory?",
          answer: <p>NIST says it may be adopted voluntarily or through government policies and mandates. Ask your regulator whether a local rule requires it of you.</p>,
        },
        {
          question: "ISO 27001 or NIST CSF?",
          answer: (
            <p>
              <PageLink href="/solutions/compliance-audit-readiness/iso-27001">ISO 27001</PageLink> sets requirements for a
              management system. The CSF is a taxonomy of outcomes. Many organisations use both.
            </p>
          ),
        },
        {
          question: "What changed in version 2.0?",
          answer: <p>It gives more weight to governance, now a function of its own, and to supply chains.</p>,
        },
      ]} />

      <Sources items={[
        { title: "The NIST Cybersecurity Framework (CSF) 2.0, NIST CSWP 29", detail: "26 February 2024.", href: "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf" },
        { title: "NIST Cybersecurity Framework website", detail: "National Institute of Standards and Technology.", href: "https://www.nist.gov/cyberframework" },
        { title: "Egyptian Financial Cybersecurity Framework, version 2.0", detail: "Central Bank of Egypt, July 2026.", href: "https://www.cbe.org.eg/-/media/project/cbe/page-content/rich-text/cybersecurity/cbe_eg-fincsf-v2,-d-,0_-2026.pdf" },
        { title: "Cyber Security Framework, SAMA Rulebook", detail: "Circular of 24 May 2017, status in force.", href: "https://rulebook.sama.gov.sa/en/cyber-security-framework-2" },
      ]} />

      <ExposureCta title="Give your Current Profile a starting point">
        <p>
          The free external exposure report shows exposed services, leaked credentials and weak spots. It does not
          produce a Profile or a Tier.
        </p>
      </ExposureCta>
    </main>
  );
}
