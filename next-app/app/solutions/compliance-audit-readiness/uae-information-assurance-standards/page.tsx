import {
  BulletList, CompareTable, ExposureCta, FaqSection, GuideByline, GuideText, PageHero, PageJsonLd, PageLink,
  Section, guideJsonLd, pageMetadata, requirePublic,
} from "@/components/page";
import { InlineCta, Sources, SupportTable, hubCrumbs } from "../_components/guide-parts";

const path = "/solutions/compliance-audit-readiness/uae-information-assurance-standards";
const title = "UAE Information Assurance Standards Guide | PurpleGuard";
const description =
  "The UAE IA Regulation, often still called NESA: who must apply it, priority levels P1 to P4, control families and where to start.";
const headline = "UAE information assurance standards (often still called NESA)";
const regulation = "https://assets.u.ae/api/public/content/0375b824125b4796b0e4928f8ab3d3df?v=e0f902e5";

export const metadata = pageMetadata({
  path, title, description,
  ogTitle: "UAE information assurance standards", ogSubtitle: "Scope and priority levels", category: "Guide",
});

export default function UaeIaGuide() {
  requirePublic(path);
  const crumbs = hubCrumbs("UAE information assurance standards", path);
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path, headline, description })]} />
      <PageHero
        crumbs={crumbs} eyebrow="United Arab Emirates" title={headline}
        secondary={{ href: "/contact", label: "Contact our Dubai office" }}
      >
        <p>
          The UAE information assurance standards are the management and technical security controls published today
          as the UAE Information Assurance (IA) Regulation, version 1.1. They raise the minimum level of protection of
          information assets across UAE entities. The telecommunications regulator, then TRA and now TDRA, developed them.
        </p>
      </PageHero>
      <GuideByline path={path} />

      <Section title="NESA compliance: what the name means today">
        <p>
          NESA is the National Electronic Security Authority, named in the UAE’s Critical Information Infrastructure
          Protection (CIIP) Policy. The market still says “NESA compliance” when it means this work.
        </p>
        <p>
          The text to work from today is the UAE IA Regulation, issued under TRA. Ask which document and version a
          contract or tender means before you scope anything against the older name.
        </p>
      </Section>

      <Section title="Who must apply the UAE IA standards?" tone="tint">
        <p>
          The UAE IA standards are mandatory for UAE government entities and for entities identified as critical. All
          other entities are highly recommended to adopt them voluntarily.
        </p>
        <p>Critical entities are designated under the CIIP Policy. Its sectors are:</p>
        <BulletList items={[
          "Chemicals, emergency services, health and nuclear",
          "Government, electricity and water, and finance",
          "ICT, oil and gas, and transport",
        ]} />
      </Section>

      <Section title="How the controls are organised and prioritised" wide>
        <p className="max-w-3xl">
          Management controls fall in families M1 to M6 and technical controls in families T1 to T9.
        </p>
        <CompareTable
          caption="Control families of the UAE IA Regulation"
          head={["Type", "Families"]}
          rows={[
            ["Management", "M1 Strategy and planning, M2 Risk management, M3 Awareness and training, M4 Human resources security, M5 Compliance, M6 Performance evaluation and improvement"],
            ["Technical", "T1 Asset management, T2 Physical and environmental security, T3 Operations management, T4 Communications, T5 Access control, T6 Third-party security, T7 Systems acquisition, development and maintenance, T8 Incident management, T9 Continuity management"],
          ]}
        />
        <CompareTable
          caption="Priority levels"
          head={["Priority", "What it means"]}
          rows={[
            ["P1", "Implement first. Based on risk assessment, P1 may be strengthened but never reduced."],
            ["P2, P3, P4", "Follow in this order. Critical entities may promote or demote them after a risk assessment."],
          ]}
        />
        <p className="max-w-3xl">
          Where to start: 34 management controls are “Always Applicable”. The others follow your risk assessment. Without
          a risk assessment, every control applies, so run that assessment early.
        </p>
      </Section>

      <Section title="Which IA controls need ongoing monitoring and testing?" tone="tint" wide>
        <CompareTable
          caption="Controls that produce recurring work"
          head={["Control", "Priority", "What it asks"]}
          rows={[
            ["T3.6.3 Monitoring system use", "P1", "Define what is monitored, have trained people review it and set how long the information is kept"],
            ["T3.6.2 Audit logging", "P2", "Produce and keep logs of user activity, exceptions and security events"],
            ["T7.7.1 Technical vulnerabilities", "P1", "Verify and act on vulnerabilities in new and production systems"],
            ["T8.2.1 Incident response plan", "P2", "Keep a documented, tested and approved plan"],
            ["T8.3.2 Reporting security events", "P4", "Report events through defined channels, including the appropriate authority"],
            ["T6.2.2 Third-party monitoring", "P2", "Monitor and review your providers’ services, reports and records"],
          ]}
        />
        <p className="max-w-3xl">
          T3.6.3 sets no fixed retention period. You define it, and you should be able to explain why.
        </p>
      </Section>

      <Section title="The role of the UAE Cyber Security Council">
        <p>
          The UAE Cabinet agreed in November 2020 to establish the Cybersecurity Council. It is chaired by the Head of
          Cyber Security for the UAE Government, and it contributes to the legal and regulatory framework and to a
          national cyber incident response plan.
        </p>
      </Section>

      <Section title="Where PurpleGuard supports this work" tone="tint" wide>
        <SupportTable
          caption="UAE IA controls and PurpleGuard services"
          head={["Control", "Service", "What you receive"]}
          reviewedBy="No authority"
          rows={[
            ["T3.6 Monitoring and logging", <PageLink key="m" href="/services/managed-soc#packages">PurpleSOC packages</PageLink>, "24/7 automated detection in every package; Comply adds a weekly analyst review and a monthly report. Logs stay searchable for 30 days, with a one-year archive."],
            ["T7.7.1 Technical vulnerabilities", <PageLink key="v" href="/services/penetration-testing">Penetration testing</PageLink>, "Findings with evidence and fixes"],
            ["T8.2 Incident response", <PageLink key="i" href="/services/managed-soc#packages">Detect and Sentinel packages</PageLink>, "Incident reports with root cause, timeline and containment"],
          ]}
        />
        <p className="max-w-3xl">
          The Comply monthly report maps to FRA and ISO 27001, not to the UAE IA controls. We have an office in Dubai;
          see <PageLink href="/locations/uae">PurpleGuard in the UAE</PageLink>.{" "}
          <GuideText href="/solutions/compliance-audit-readiness/adhics">
            Abu Dhabi healthcare providers should also read{" "}
            <PageLink href="/solutions/compliance-audit-readiness/adhics">ADHICS for Abu Dhabi healthcare</PageLink>.{" "}
          </GuideText>
          Teams that run a management system may want <PageLink href="/solutions/compliance-audit-readiness/iso-27001">ISO 27001</PageLink>.
        </p>
        <InlineCta>A risk assessment needs to know what is exposed. The free report shows the view from the internet.</InlineCta>
      </Section>

      <FaqSection items={[
        {
          question: "Does it apply to a private company that is not critical?",
          answer: <p>It is recommended, not mandatory. Your contracts or your sector regulator may still ask for it, so check both.</p>,
        },
        {
          question: "Do healthcare providers in Abu Dhabi have their own standard?",
          answer: (
            <p>
              Yes, ADHICS, and its controls cite UAE IA control numbers.
              <GuideText href="/solutions/compliance-audit-readiness/adhics">
                {" "}See <PageLink href="/solutions/compliance-audit-readiness/adhics">our ADHICS page</PageLink>.
              </GuideText>
            </p>
          ),
        },
      ]} />

      <Sources items={[
        { title: "UAE Information Assurance Regulation, version 1.1", detail: "March 2020, published by TRA and linked from the UAE government portal.", href: regulation },
        { title: "Cyber safety and digital security, u.ae", detail: "Page updated 1 October 2026.", href: "https://u.ae/en/information-and-services/justice-safety-and-the-law/Safety/cyber-safety-and-digital-security" },
        { title: "Critical Information Infrastructure Protection Policy", detail: "National Electronic Security Authority.", href: "https://assets.u.ae/api/public/content/b0c409a3e65f45859963ab11b28ef62d?v=18865572" },
      ]} />

      <ExposureCta title="See your exposure from the outside">
        <p>
          The free external exposure report shows services, credentials and weak spots that can be found from the
          internet. For questions about your scope, call our Dubai office on +971 58 515 9666.
        </p>
      </ExposureCta>
    </main>
  );
}
