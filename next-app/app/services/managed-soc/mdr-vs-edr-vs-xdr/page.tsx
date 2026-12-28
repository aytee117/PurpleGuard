import {
  BulletList, CompareTable, ExposureCta, FaqSection, GuideByline, PageHero, PageJsonLd,
  PageLink, Section, SourceLink, guideJsonLd, pageMetadata, requirePublic,
} from "@/components/page";
import { InlineCta, crumbsFor } from "../_components";

const PATH = "/services/managed-soc/mdr-vs-edr-vs-xdr";
const H1 = "MDR vs EDR vs XDR";
const DESCRIPTION =
  "EDR and XDR are technology. MDR is people running detection and response. What each covers, who watches it and how to choose.";

export const metadata = pageMetadata({
  path: PATH,
  title: "MDR vs EDR vs XDR: Which Do You Need? | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: H1,
  ogSubtitle: "Two technologies and one service",
  category: "Guide",
});

export default function MdrVsEdrVsXdrPage() {
  requirePublic(PATH);
  const crumbs = crumbsFor("MDR vs EDR vs XDR", "mdr-vs-edr-vs-xdr");
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path: PATH, headline: H1, description: DESCRIPTION })]} />
      <PageHero crumbs={crumbs} eyebrow="Guide" title={H1} cta={false} secondary={null}>
        <p>
          The short answer to MDR vs EDR vs XDR: EDR is technology on devices, and XDR is technology that joins several
          sources. MDR is a service in which people run detection and response.
        </p>
      </PageHero>
      <GuideByline path={PATH} />

      <Section title="The three at a glance" wide>
        <p className="max-w-3xl">
          EDR stands for endpoint detection and response, XDR for extended detection and response, and MDR for managed
          detection and response. MDR and XDR are market terms, described here by what they do.
        </p>
        <CompareTable
          caption="EDR, MDR and XDR compared"
          head={["", "EDR", "MDR", "XDR"]}
          rows={[
            ["What it is", "Technology", "Service", "Technology"],
            ["What it covers", "Endpoints", "The tools placed under it", "Several sources joined"],
            ["Who watches it", "Your team, unless managed", "The provider's experts", "Your team, unless managed"],
            ["Who acts", "Your team, unless managed", "The provider, at once or after asking you", "Your team, unless managed"],
            ["What you still need", "Someone to read and act", "Supported tools and a contact who can decide", "Someone to read and act"],
            [
              "PurpleGuard's version",
              <PageLink key="edr" href="/services/managed-soc/managed-edr">PurpleSOC Endpoint: managed EDR on CrowdStrike Falcon</PageLink>,
              <PageLink key="mdr" href="/services/managed-soc/mdr">MDR on supported existing tools</PageLink>,
              <PageLink key="xdr" href="/services/managed-soc">PurpleSOC: a managed SOC on an Open XDR platform</PageLink>,
            ],
          ]}
        />
      </Section>

      <Section title="EDR vs MDR: a tool or a team?" tone="tint">
        <p>
          In EDR vs MDR, the first is a tool and the second is a team. EDR records what happens on a device and flags
          what looks wrong. The{" "}
          <SourceLink href="https://www.cisa.gov/stopransomware/ransomware-guide">CISA #StopRansomware Guide</SourceLink>{" "}
          recommends application allowlisting, EDR, or both on all assets.
        </p>
        <p>
          EDR alone is enough when someone in your organisation reads it and acts on it in the hours that matter. MDR
          puts experts behind your existing tools, and you choose whether they contain threats at once or ask first.
          Managed EDR sits between the two: one technology, run for you.
        </p>
      </Section>

      <Section title="XDR vs EDR: one source or several?">
        <p>
          XDR vs EDR is a question of reach. EDR sees the endpoint. XDR joins endpoint, identity, network and cloud
          data, so events that look unrelated can be read together.
        </p>
        <p>
          Take an attacker who starts on a laptop and then{" "}
          <SourceLink href="https://attack.mitre.org/tactics/TA0008/">moves laterally</SourceLink> to other systems.
          Endpoint data shows the laptop. Joined data can show the whole movement as one incident.
        </p>
      </Section>

      <Section title="Which one should you choose?" tone="tint">
        <BulletList
          items={[
            <><strong>No endpoint tool and nobody to run one:</strong> <PageLink href="/services/managed-soc/managed-edr">managed EDR on CrowdStrike Falcon</PageLink>.</>,
            <><strong>Good tools, but nobody watching them:</strong> <PageLink href="/services/managed-soc/mdr">MDR services</PageLink>.</>,
            <><strong>Many log sources, or evidence for auditors:</strong> a <PageLink href="/services/managed-soc">managed SOC</PageLink> on Open XDR.</>,
            <><strong>A staffed security team:</strong> EDR or XDR run in-house may be enough, and you may need nothing from us.</>,
          ]}
        />
        <InlineCta />
      </Section>

      <Section title="Can you use them together?">
        <p>
          Yes. Endpoint detections can feed a wider platform, and a service can run either one. In our case, Falcon
          alerts from PurpleSOC Endpoint feed PurpleSOC.
        </p>
      </Section>

      <FaqSection
        items={[
          { question: "Is MDR a replacement for EDR?", answer: <p>No. MDR is people, and they need detection technology underneath, such as EDR.</p> },
          {
            question: "Does XDR replace a SIEM?",
            answer: <p>It depends on the platform. See <PageLink href="/services/managed-soc/siem-as-a-service">SIEM as a service</PageLink> for how ours handles logs.</p>,
          },
          { question: "Is antivirus still needed?", answer: <p>Some endpoint services include it. PurpleSOC Endpoint combines next-generation antivirus and EDR.</p> },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
