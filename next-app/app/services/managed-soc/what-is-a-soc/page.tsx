import {
  BulletList, ExposureCta, FaqSection, GuideByline, PageHero, PageJsonLd, PageLink,
  Section, SourceLink, Timeline, guideJsonLd, pageMetadata, requirePublic,
} from "@/components/page";
import { crumbsFor } from "../_components";

const PATH = "/services/managed-soc/what-is-a-soc";
const H1 = "What is a SOC (security operations center)?";
const DESCRIPTION =
  "What the letters SOC mean, what a security operations center does, who works in one and the ways to get one.";
const NIST_80053 = "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf";

export const metadata = pageMetadata({
  path: PATH,
  title: "What Is a SOC? Security Operations Center | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "What is a SOC?",
  ogSubtitle: "The security operations center explained",
  category: "Guide",
});

const h3 = "text-xl font-semibold text-slate-900";

export default function WhatIsASocPage() {
  requirePublic(PATH);
  const crumbs = crumbsFor("What is a SOC", "what-is-a-soc");
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path: PATH, headline: H1, description: DESCRIPTION })]} />
      <PageHero crumbs={crumbs} eyebrow="Guide" title={H1} cta={false} secondary={null}>
        <p>
          What is a SOC? It is the team, with its processes and tools, that watches an organisation&rsquo;s systems on
          an ongoing basis and detects, analyses and responds to security incidents. NIST calls it &ldquo;the focal
          point for security operations and computer network defense for an organization&rdquo;.
        </p>
        <p className="text-base">
          Source: <a className="underline underline-offset-4" href={NIST_80053} target="_blank" rel="noopener noreferrer">NIST SP 800-53 Rev. 5, control IR-4(14)</a>.
        </p>
      </PageHero>
      <GuideByline path={PATH} />

      <Section title="SOC meaning: what the letters stand for">
        <p>
          Here, SOC means security operations center, spelled centre in British English. It is not SOC 2,
          which is an audit report about an organisation&rsquo;s controls and not a team.
        </p>
      </Section>

      <Section title="What does a security operations center do?" tone="tint" wide>
        <p className="max-w-3xl">
          A security operations center monitors, detects, analyses, responds and improves. NIST describes the data it
          works from as coming from several sources, including perimeter defences, network devices and endpoint agents.
          Follow one illustrative alert, a sign-in to a staff account from an unusual place:
        </p>
        <Timeline
          steps={[
            { title: "Monitor", text: <p>The sign-in record arrives with all the other logs.</p> },
            { title: "Detect", text: <p>A rule flags that it does not fit how the account is normally used.</p> },
            { title: "Analyse", text: <p>An analyst checks what else the account did, and asks whether the person is travelling.</p> },
            { title: "Respond", text: <p>If it was not them, the session is ended, the password reset and the incident recorded.</p> },
            { title: "Improve", text: <p>The report notes how access was gained, and detections or settings are adjusted. Then the cycle starts again.</p>, loop: true },
          ]}
        />
        <p className="max-w-3xl">
          Incident response also belongs to wider risk management:{" "}
          <SourceLink href="https://csrc.nist.gov/pubs/sp/800/61/r3/final">NIST SP 800-61 Rev. 3</SourceLink> places it
          within the NIST Cybersecurity Framework 2.0.
        </p>
      </Section>

      <Section title="What is SOC work in practice? People, process and tools">
        <p>Day to day, SOC work has three parts.</p>
        <h3 className={h3}>People</h3>
        <p>
          The operational staff responsible for the security of your systems. This includes analysts, incident response
          personnel, and security engineers for your network and systems.
        </p>
        <h3 className={h3}>Process</h3>
        <p>
          Triage, escalation, containment and reporting need to be agreed before an incident, not during one. In our
          PurpleSOC service, for example, the escalation matrix and playbooks are agreed before go-live.
        </p>
        <h3 className={h3}>Tools</h3>
        <p>
          A SIEM gathers security data and presents it as actionable information, and endpoint detection and response
          (EDR) records and flags what happens on computers. See{" "}
          <PageLink href="/services/managed-soc/siem-as-a-service">SIEM as a service</PageLink> for the log platform.
        </p>
      </Section>

      <Section title="What a SOC looks at: an example" tone="tint">
        <p>This is PurpleGuard&rsquo;s practice. Other SOCs may choose differently.</p>
        <BulletList
          items={[
            "Firewalls: what was allowed, denied and changed at the edge",
            "Identity: who signed in and whose privileges changed",
            "Servers: what happened where your data and applications live",
            "Cloud email: where phishing and account abuse tend to show",
            "Endpoints: what ran on people's computers",
          ]}
        />
        <p>
          For public guidance on what to log, see{" "}
          <SourceLink href="https://www.cisa.gov/resources-tools/resources/best-practices-event-logging-and-threat-detection">
            Best Practices for Event Logging and Threat Detection
          </SourceLink>{" "}
          (CISA and partners, 21 August 2024).
        </p>
      </Section>

      <Section title="Ways to get a SOC">
        <p>There are three ways to get a fully operational SOC:</p>
        <ol className="list-decimal space-y-3 pl-6 marker:text-[#6633cc]">
          <li>
            <strong>Self-managed:</strong> hire the people, buy and run the tools, and establish your operating procedures
            and incident response playbooks.
          </li>
          <li>
            <strong>Co-managed:</strong> hand part of your operations to an external provider who works hand in hand with
            your team. That part could be some tools and their operation, integrated with the tools your security team
            already runs internally.
          </li>
          <li>
            <strong>SOC as a service (SOCaaS):</strong> a provider takes over your security operations, and comes back to
            you with reports or requests to respond, as your contract sets out. In some cases you can fully delegate an
            external SOC team to act on your behalf in security incidents. A defined scope and an escalation matrix then
            say who has the authority to do what, and when.
          </li>
        </ol>
        <p>
          Compare the options in <PageLink href="/services/managed-soc/managed-soc-vs-in-house-soc">managed or in-house SOC</PageLink>,
          read how <PageLink href="/services/managed-soc/what-is-soc-as-a-service">SOC as a service</PageLink> works, or
          see <PageLink href="/services/managed-soc">our managed SOC</PageLink>.
        </p>
      </Section>

      <FaqSection
        items={[
          {
            question: "Does a SOC have to run 24/7?",
            answer: <p>Ideally, yes, especially for environments with sensitive personal data or proprietary, mission-critical assets. Monitoring should run 24/7, and a team that can respond at any time, on any day, leaves smaller gaps for attackers.</p>,
          },
          {
            question: "Is a SOC the same as a SIEM?",
            answer: <p>No: a SIEM is a tool a SOC uses. <PageLink href="/services/managed-soc/siem-as-a-service">The SIEM page</PageLink> explains the difference.</p>,
          },
          {
            question: "Do small organisations need one?",
            answer: <p>They need someone to watch and respond. NIST notes that smaller organisations may employ a third party to provide that capability.</p>,
          },
        ]}
      />
      <ExposureCta title="See what attackers can see first" />
    </main>
  );
}
