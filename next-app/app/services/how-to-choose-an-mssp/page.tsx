import Link from "next/link";
import {
  BulletList, CompareTable, CTA_HREF, CTA_LABEL, ExposureCta, FaqSection, GuideByline, GuideText, PageHero, PageJsonLd, PageLink,
  Section, SourceLink, guideJsonLd, pageMetadata, primaryButton, requirePublic,
} from "@/components/page";

const PATH = "/services/how-to-choose-an-mssp";
const HEADLINE = "How to choose an MSSP: nine criteria to check before you sign";
const DESCRIPTION =
  "Nine criteria for comparing managed security service providers, with what a good fit looks like, the warning signs, and our own answers.";

export const metadata = pageMetadata({
  path: PATH,
  title: "How to Choose an MSSP: Nine Criteria | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "How to choose an MSSP",
  ogSubtitle: "Nine criteria and the warning signs",
  category: "Guide",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "How to choose an MSSP", url: PATH },
];

const criteria = [
  {
    name: "Hours covered",
    good: "The provider states when analysts are on duty, separately from when software is running.",
    warning: "\u201c24/7\u201d with no word on who is awake.",
  },
  {
    name: "Responsibility matrix",
    good: "A written split of who does what, with a list of actions the provider may take, such as isolating a device or disabling an account, and how each is approved.",
    warning: "\u201cWe respond to incidents\u201d with no list of actions or owners.",
  },
  {
    name: "Service levels in writing",
    good: "Separate times for alert, analyst response, containment and report, for each package.",
    warning: "One headline number that applies to no particular step.",
  },
  {
    name: "Current vs proposed tools",
    good: "Works with the tools you already have where it can, names the log sources it will read, states how long logs are kept and how you get your data back.",
    warning: "You must replace working tools before anything can be monitored.",
  },
  {
    name: "Location of the provider's teams",
    good: "The provider says where analysts sit and where data is hosted, so you can check your regulator's rules.",
    warning: "A vague \u201cin the cloud\u201d when your rules name a country.",
  },
  {
    name: "Spoken languages",
    good: "Analysts can explain an incident in the language your team works in.",
    warning: "Language support stops at sales, and alerts arrive in one language only.",
  },
  {
    name: "Evidence provided",
    good: "Records of the work done and of each incident, clear enough to show an auditor.",
    warning: "You are told that all is well, with nothing to show for it.",
  },
  {
    name: "Testing",
    good: "The provider tests whether its own detection works and changes rules after what it finds.",
    warning: "Detection rules nobody has ever tried to get past.",
  },
  {
    name: "Report samples",
    good: "You see the format of both the periodic report and the incident report before you sign, and the framework each is aligned to.",
    warning: "\u201cAligned to\u201d presented as if it meant compliant, or no example of the format.",
  },
];

const answers: [string, string][] = [
  ["Hours covered", "It depends on the package: a weekly analyst review (Comply), business hours with an on-call engineer (Detect) or 24/7 analysts (Sentinel). Automated detection runs 24/7 on all three."],
  ["Responsibility matrix", "Comply gives guidance only. Detect responds after you approve. Sentinel may act on authority you gave in advance."],
  ["Service levels in writing", "Automated priority 1 alert within 15 minutes on every package. Priority 1 analyst response: the next business day on Comply, 30 minutes on Detect (60 after hours), 30 minutes around the clock on Sentinel. On Detect and Sentinel, containment within 60 minutes of approval, or pre-authorised. Incident report: 3 business days on Detect, 2 on Sentinel, no committed report on Comply."],
  ["Current vs proposed tools", "Logs from firewalls, identity, servers, Microsoft 365, email security alerts and endpoints: 30 days searchable plus a one-year archive."],
  ["Location of the provider's teams", "Offices in Dubai and Cairo, and a cloud-hosted platform. We have no office in Saudi Arabia and serve it remotely. In Egypt, PurpleSOC is hosted in the country."],
  ["Spoken languages", "Arabic and English."],
  ["Evidence provided", "For work done, a monthly security report on every package. For incidents, notifications on every package and incident reports on Detect and Sentinel."],
  ["Testing", "Our in-house penetration testing team turns its findings into detection rules for PurpleSOC customers. Detect includes an annual external test; Sentinel includes external and internal testing."],
  ["Report samples", "Periodic: a monthly report; on Comply it is mapped to FRA and ISO 27001, which is not the same as being compliant. Incidents: a report within 3 business days on Detect and 2 on Sentinel. Ask us to walk you through the format before you sign."],
];

export default function HowToChooseAnMsspPage() {
  requirePublic(PATH);
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path: PATH, headline: HEADLINE, description: DESCRIPTION })]} />
      <PageHero crumbs={crumbs} eyebrow="Guide" title={HEADLINE} cta={false} secondary={null}>
        <p>Here is how to choose an MSSP: use these nine points to compare providers.</p>
        <ol className="list-decimal pl-6">
          {criteria.map((item) => <li key={item.name}>{item.name}</li>)}
        </ol>
        <p>A disclosure: we are an MSSP. Our own answers are in a separate, labelled table further down.</p>
      </PageHero>
      <GuideByline path={PATH} />

      <Section title="First, decide how much you want to hand over to the provider" wide>
        <p className="max-w-3xl">
          Coverage comes in three broad models. Choosing one first stops you comparing unlike quotes. Our packages are
          used here as examples; see the <PageLink href="/services/managed-soc#packages">managed SOC packages</PageLink>.
        </p>
        <CompareTable
          caption="Three coverage models"
          head={["Model", "Example", "What you get", "What it does not do"]}
          rows={[
            ["Automated alerts with weekly review", "PurpleSOC Comply", "Detection 24/7, a weekly analyst review and guidance", "Nobody acts for you, and no analyst picks up an alert the same hour as a matter of course"],
            ["Analysts in business hours", "PurpleSOC Detect", "Business-hours analysts, an on-call engineer and response after approval", "No action without your approval, and no full analyst shift at night"],
            ["24/7 analysts who may act", "PurpleSOC Sentinel", "Round-the-clock analysts and pre-authorised response", "No action beyond what you authorised, and it does not replace your IT team"],
          ]}
        />
        <p className="max-w-3xl">
          If endpoints are your main concern, compare <PageLink href="/services/managed-soc/managed-edr">managed EDR</PageLink>;
          if you have tools and need experts behind them, compare{" "}
          <PageLink href="/services/managed-soc/mdr">managed detection and response</PageLink>. Threats outside your
          network are covered by <PageLink href="/services/digital-risk-protection">digital risk protection</PageLink>, and
          proving weaknesses by <PageLink href="/services/penetration-testing">penetration testing</PageLink>.
        </p>
        <p className="max-w-3xl">
          Still deciding whether to outsource at all? See{" "}
          <GuideText href="/services/managed-soc/managed-soc-vs-in-house-soc">
            <PageLink href="/services/managed-soc/managed-soc-vs-in-house-soc">managed SOC or in-house SOC</PageLink> and{" "}
          </GuideText>
          <PageLink href="/services/what-is-an-mssp">what an MSSP is</PageLink>.
        </p>
      </Section>

      <Section title="Nine criteria to compare providers" tone="tint" wide>
        <CompareTable
          caption="Nine criteria to compare providers"
          head={["Criterion", "A good fit", "Warning sign"]}
          rows={criteria.map((item) => [item.name, item.good, item.warning])}
        />
        <p className="max-w-3xl">Price is left off this list on purpose; see <PageLink href="/pricing">what sets the cost</PageLink>.</p>
        <p><Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link></p>
      </Section>

      <Section title="Choosing an MSSP in the UAE">
        <p>If you are comparing MSSPs in the UAE, add these checks to the nine.</p>
        <BulletList
          items={[
            "Which legal entity signs the contract, and under which country's law?",
            "Where are the platform and the analysts?",
            "Which UAE framework are the reports aligned to?",
            "Can the team work with you in Arabic as well as English?",
            "Who answers during the UAE working week?",
          ]}
        />
        <p>Our UAE arrangement is described on <PageLink href="/locations/uae">our UAE page</PageLink>, and framework support under <PageLink href="/solutions/compliance-audit-readiness">compliance and audit readiness</PageLink>.</p>
      </Section>

      <Section title="How PurpleGuard answers these questions" tone="tint" wide>
        <p className="max-w-3xl"><strong>These are our own answers.</strong> Hold them to the same standard as anyone else&apos;s.</p>
        <div className="rounded-[14px] border-2 border-[#6633cc] p-1">
          <CompareTable caption="PurpleGuard's own answers to the nine criteria" head={["Criterion", "Our answer"]} rows={answers} />
        </div>
      </Section>

      <Section title="Next step">
        <p>
          Test a provider on something small before you sign: ask for an exposure report or a scoped test. Our exposure
          report is free.
        </p>
      </Section>

      <FaqSection items={[
        { question: "How much does an MSSP cost?", answer: <p>It depends on what is protected, hours covered by people and response rights; see <PageLink href="/pricing">pricing factors</PageLink>.</p> },
        {
          question: "Is CrowdStrike an MSSP?",
          answer: (
            <p>
              CrowdStrike is a security vendor that makes security products. It does offer some{" "}
              <SourceLink href="https://www.crowdstrike.com/en-us/services/">managed services</SourceLink>, such as MDR,
              built on its well-known Falcon platform. A provider like PurpleGuard can choose Falcon as one module within
              your security stack, and is not limited to CrowdStrike products for the other modules you need.
            </p>
          ),
        },
        { question: "MSSP or in-house SOC?", answer: (
          <p>
            It depends on many factors, mostly related to your organisation&apos;s resources
            <GuideText href="/services/managed-soc/managed-soc-vs-in-house-soc">
              ; see <PageLink href="/services/managed-soc/managed-soc-vs-in-house-soc">the comparison</PageLink>
            </GuideText>.
          </p>
        ) },
      ]} />

      <ExposureCta title="Put PurpleGuard to the test" />
    </main>
  );
}
