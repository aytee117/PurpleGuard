import {
  BulletList, ExposureCta, FaqSection, GuideByline, PageHero, PageJsonLd, PageLink,
  Section, SourceLink, Timeline, guideJsonLd, pageMetadata, requirePublic,
} from "@/components/page";
import { crumbsFor } from "../_components";

const PATH = "/services/managed-soc/what-is-soc-as-a-service";
const H1 = "What is SOC as a service (SOCaaS)?";
const DESCRIPTION =
  "What SOC as a service covers, how it works month to month, what stays your job and what to check before buying.";
const NIST_80053 = "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf";

export const metadata = pageMetadata({
  path: PATH,
  title: "What Is SOC as a Service (SOCaaS)? | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: H1,
  ogSubtitle: "The delivery model explained",
  category: "Guide",
});

export default function WhatIsSocAsAServicePage() {
  requirePublic(PATH);
  const crumbs = crumbsFor("What is SOC as a service", "what-is-soc-as-a-service");
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path: PATH, headline: H1, description: DESCRIPTION })]} />
      <PageHero crumbs={crumbs} eyebrow="Guide" title={H1} cta={false} secondary={null}>
        <p>
          What is SOC as a service? It is a security operations centre delivered by a provider as a subscription,
          instead of one you staff yourself. NIST notes that{" "}
          <a className="underline underline-offset-4" href={NIST_80053} target="_blank" rel="noopener noreferrer">a SOC capability can be obtained in a variety of ways</a>{" "}
          (SP 800-53 Rev. 5, IR-4(14)), a third party among them. It assumes you know{" "}
          <PageLink href="/services/managed-soc/what-is-a-soc">what a SOC is</PageLink>.
        </p>
      </PageHero>
      <GuideByline path={PATH} />

      <Section title="How does SOC as a service work?" wide>
        <p className="max-w-3xl">
          With SOC as a service, your logs go to the provider&rsquo;s platform and its team works from them. As one
          example, our PurpleSOC service starts with four onboarding steps and then runs a monthly loop.
        </p>
        <Timeline
          steps={[
            { title: "Kick off", text: <p>Scope, contacts and approvals are agreed.</p> },
            { title: "Connect", text: <p>Log sources are connected.</p> },
            { title: "Tune", text: <p>Noise is reduced and playbooks are checked.</p> },
            { title: "Go live", text: <p>Then the loop runs: collect, detect, respond and test, with a report each month.</p> },
          ]}
        />
      </Section>

      <Section title="Which SOC services are included?" tone="tint">
        <p>Providers differ, but these are the usual SOC services:</p>
        <BulletList
          items={[
            <><strong>Log collection:</strong> gathering records from your systems.</>,
            <><strong>Monitoring:</strong> applying detections to them.</>,
            <><strong>Triage:</strong> deciding which alerts are real.</>,
            <><strong>Threat hunting:</strong> searching for activity that raised no alert.</>,
            <><strong>Response:</strong> containing a threat, or advising you how to.</>,
            <><strong>Reporting:</strong> recording what happened and what to change.</>,
            <><strong>Threat intelligence (optional):</strong> adding outside knowledge of current threats to the work above.</>,
          ]}
        />
        <p>
          Check one phrase carefully. &ldquo;24/7&rdquo; can mean automation or people, so ask which. In PurpleSOC,
          automated detection is 24/7 in every package, while 24/7 analysts are in the Sentinel package only:{" "}
          <PageLink href="/services/managed-soc#packages">see the packages</PageLink>.
        </p>
      </Section>

      <Section title="SOCaaS, managed SOC and MDR: what the names mean">
        <p>
          These are market terms. We found no neutral public body that defines them, so here is how we use them.
        </p>
        <BulletList
          items={[
            <><strong>SOCaaS:</strong> a SOC bought as a subscription.</>,
            <><strong><PageLink href="/services/managed-soc">Managed SOC</PageLink>:</strong> the same model under another name.</>,
            <><strong><PageLink href="/services/managed-soc/mdr">Managed detection and response (MDR)</PageLink>:</strong> experts working behind security tools you already run.</>,
          ]}
        />
        <p>
          Where the offer is mainly the log platform, you may also see{" "}
          <PageLink href="/services/managed-soc/siem-as-a-service">SIEM as a service</PageLink>.
        </p>
      </Section>

      <Section title="What stays your responsibility?" tone="tint">
        <p>Buying the service does not hand everything over. You still:</p>
        <BulletList
          items={[
            "approve actions that your agreement leaves to you",
            "keep contacts and escalation routes current",
            "fix root causes, such as an unpatched system or a weak setting",
            "stay accountable for your own risk",
          ]}
        />
        <p>
          <SourceLink href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-131a">CISA advisory AA22-131A</SourceLink>{" "}
          tells customers to ensure that contracts with managed service providers set out who owns each security role
          and responsibility.
        </p>
      </Section>

      <Section title="Is SOC as a service right for you?">
        <p>It is likely to fit if:</p>
        <BulletList
          items={[
            "nobody can watch alerts at night or at weekends",
            "you need monitoring running sooner than you could hire and build",
            "auditors or customers ask for evidence that logs are reviewed",
          ]}
        />
        <p>It is less likely to fit if:</p>
        <BulletList
          items={[
            "you already staff a SOC that covers the hours you need",
            "rules that apply to you require monitoring to stay in-house or in a place the provider cannot meet",
          ]}
        />
        <p>
          Next, compare <PageLink href="/services/managed-soc/managed-soc-vs-in-house-soc">managed or in-house SOC</PageLink>{" "}
          and look at <PageLink href="/services/managed-soc/soc-as-a-service-cost">SOC as a service cost</PageLink>.
        </p>
      </Section>

      <FaqSection
        items={[
          { question: "How long does it take to start?", answer: <p>It depends on the provider and your size. PurpleSOC onboarding takes 10 to 20 business days for up to 500 users.</p> },
          { question: "Do we need to buy hardware?", answer: <p>That varies by provider. For PurpleSOC you do not.</p> },
          { question: "Who sees our logs?", answer: <p>Ask the provider where your logs are stored, who can access them and for how long they are kept, and have the answers written into the agreement.</p> },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
