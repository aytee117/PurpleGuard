import {
  BulletList, CompareTable, ExposureCta, FaqSection, PageHero, PageJsonLd,
  PageLink, Section, SourceLink, StepList, pageMetadata, GuideText,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";
import { InlineCta, crumbsFor } from "../_components";

const PATH = "/services/managed-soc/managed-edr";
const DESCRIPTION =
  "CrowdStrike Falcon on Windows, macOS and Linux, licences included, run by PurpleGuard with 24/7 cover. Managed EDR with PurpleSOC Endpoint.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Managed EDR on CrowdStrike Falcon | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "Managed EDR on CrowdStrike Falcon",
  ogSubtitle: "PurpleSOC Endpoint: supplied, watched and acted on",
  category: "Managed EDR",
});

export default function ManagedEdrPage() {
  const crumbs = crumbsFor("Managed EDR", "managed-edr");
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[serviceJsonLd({ name: "PurpleSOC Endpoint", description: DESCRIPTION, url: PATH, category: "Managed EDR" })]}
      />
      <PageHero crumbs={crumbs} eyebrow="PurpleSOC Endpoint" title="Managed EDR on CrowdStrike Falcon">
        <p>
          PurpleSOC Endpoint is managed EDR: we supply CrowdStrike Falcon for your computers and servers, run it and
          act on what it finds. EDR means endpoint detection and response. A global 24/7 MDR team backs our engineers.
        </p>
      </PageHero>

      <Section title="What a managed CrowdStrike Falcon service includes">
        <p>This CrowdStrike Falcon managed service covers, every month:</p>
        <BulletList
          items={[
            "the Falcon sensor on Windows, macOS and Linux",
            "next-generation antivirus and EDR",
            "licences",
            "console management: policies, groups, sensor updates and exclusions",
            "triage of detections",
            "containment, with your approval needed for critical servers",
            "a report for each confirmed incident",
            "a monthly report on detections, actions, device health and advice",
          ]}
        />
      </Section>

      <Section title="From an EDR solution to a watched one" tone="tint">
        <p>
          Attackers get past antivirus that only recognises known signatures. An EDR solution records and flags more,
          but its console helps only if someone reads it and acts. When the service is managed, reading and acting
          become our job, including outside your working day.
        </p>
        <p>
          The <SourceLink href="https://www.cisa.gov/stopransomware/ransomware-guide">CISA #StopRansomware Guide</SourceLink>{" "}
          recommends application allowlisting, EDR, or both on all assets.
        </p>
      </Section>

      <Section title="How managed EDR works: deploy, watch, act, report">
        <StepList
          steps={[
            { title: "Deploy", text: <p>We roll out the sensor and set policies with your team.</p> },
            {
              title: "Watch",
              text: (
                <p>
                  Detections are triaged 24/7 by PurpleGuard and the global MDR team that backs us. We check findings
                  with you in Arabic or English.
                </p>
              ),
            },
            { title: "Act", text: <p>We contain the threat, including by isolating the device. Critical servers need your approval first.</p> },
            { title: "Report", text: <p>You get a report of what happened, what we did and what to change.</p> },
          ]}
        />
      </Section>

      <Section title="Who does what" tone="tint" wide>
        <p className="max-w-3xl">You stay in control of access, of what counts as normal and of your critical servers.</p>
        <CompareTable
          caption="PurpleGuard and customer responsibilities"
          head={["Activity", "PurpleGuard", "You"]}
          rows={[
            ["Sensor rollout and policies", "Plans, deploys, configures", "Approve, give access"],
            ["Detection and triage, 24/7", "Yes, with the MDR team", "Nothing to do"],
            ["Verifying a finding", "Contacts you", "Confirm whether it is normal"],
            ["Isolating a device", "Yes, on your behalf", "Approve for critical servers"],
            ["Incident report", "Writes it and walks you through it", "Act on recommendations"],
            ["Monthly review", "Prepares and presents", "Attend and decide"],
          ]}
        />
        <div className="max-w-3xl">
          <InlineCta secondary={{ href: "/contact", label: "Contact us" }} />
        </div>
      </Section>

      <Section title="Endpoint alerts inside your SOC">
        <p>
          Endpoints are one view. If you add <PageLink href="/services/managed-soc">our managed SOC</PageLink>, Falcon
          alerts feed PurpleSOC, so an attack that moves from a laptop to the network shows as one incident rather than
          two unrelated ones.
        </p>
      </Section>

      <Section title="Is managed EDR the right fit?" tone="tint">
        <p>It fits from 10 devices, on a 12-month or monthly term. Two cases point elsewhere:</p>
        <BulletList
          items={[
            <>You already run security tools and want people behind them: see <PageLink href="/services/managed-soc/mdr">MDR services</PageLink>.</>,
            <>You want firewalls, identity and cloud logs watched too: see <PageLink href="/services/managed-soc">managed SOC</PageLink>.</>,
          ]}
        />
        <p>
          <GuideText href="/services/managed-soc/mdr-vs-edr-vs-xdr">For the difference between the labels, read{" "}
          <PageLink href="/services/managed-soc/mdr-vs-edr-vs-xdr">MDR vs EDR vs XDR</PageLink>.{" "}</GuideText>For patching and
          device management, see{" "}
          <PageLink href="/services/managed-infrastructure/endpoint-management">endpoint management</PageLink>. For the
          wider plan against encryption and extortion, see{" "}
          <PageLink href="/solutions/ransomware-defense">ransomware defence</PageLink>.
        </p>
      </Section>

      <FaqSection
        items={[
          { question: "Which operating systems are covered?", answer: <p>Windows, macOS and Linux.</p> },
          { question: "Are licences included?", answer: <p>Yes. The CrowdStrike Falcon licences are part of the service.</p> },
          { question: "Will you isolate a device without asking?", answer: <p>We isolate devices on your behalf. For critical servers we need your approval first.</p> },
          { question: "Is it a replacement for antivirus?", answer: <p>It includes next-generation antivirus as well as EDR.</p> },
          { question: "What happens at night?", answer: <p>Detections are still triaged. PurpleGuard is backed by a global 24/7 MDR team.</p> },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
