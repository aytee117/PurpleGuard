import {
  BulletList, CardGrid, CompareTable, ExposureCta, FaqSection, PageHero, PageJsonLd,
  PageLink, Section, StepList, pageMetadata,
} from "@/components/page";
import { isPublic } from "@/lib/site-routes";
import { serviceJsonLd } from "@/lib/json-ld";
import { InlineCta, crumbsFor } from "./_components";

const PATH = "/services/managed-soc";
const DESCRIPTION =
  "A SOC as a monthly service. Three PurpleSOC packages by how much we do for you, with 24/7 automated detection. Start with a free exposure report.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Managed SOC Services in UAE, Egypt & KSA | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "Managed SOC services",
  ogSubtitle: "PurpleSOC: Comply, Detect and Sentinel",
  category: "PurpleSOC",
});

const h3 = "text-xl font-semibold text-slate-900";

export default function ManagedSocPage() {
  const crumbs = crumbsFor();
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[serviceJsonLd({ name: "PurpleSOC managed SOC", description: DESCRIPTION, url: PATH, category: "Managed SOC" })]}
      />
      <PageHero crumbs={crumbs} eyebrow="PurpleSOC" title="Managed SOC services with PurpleSOC">
        <p>
          PurpleSOC is our managed SOC: a security operations centre that we run for you as a monthly service.
          It is for mid-size organisations that need their logs watched without building a team to do it.
          Every package has 24/7 automated detection. The packages differ by who acts on an alert, and when.
        </p>
      </PageHero>

      <Section title="What our managed SOC services include">
        <p>
          Our managed SOC services run as one loop: we collect your logs, detect threats in them, respond at the
          level your package sets, and test what we monitor. We collect from:
        </p>
        <BulletList
          items={[
            "firewalls",
            "your identity directory: sign-ins and privilege changes",
            "Windows and Linux servers",
            "cloud email and office audit logs",
            "endpoints",
          ]}
        />
        <p>You receive four things:</p>
        <BulletList
          items={[
            "incident notifications",
            "incident reports on Detect and Sentinel",
            "a monthly report",
            "an External Exposure Report twice a year, showing what attackers can see from the internet",
          ]}
        />
      </Section>

      <Section title="How a managed security operations center works with your team" tone="tint">
        <p>
          A managed security operations center is a shared job. We monitor and investigate. You name the people we
          contact, you decide what your package leaves to you, and you fix what only you can change. In Detect we act
          after your approval. In Sentinel you authorise agreed actions in advance. In Comply we give guidance and
          your team acts.
        </p>
        <p>
          Onboarding is included and has four steps. It takes 10 business days for size S (up to about 100 users) and
          20 for size M (100 to 500 users).
        </p>
        <StepList
          steps={[
            { title: "Kick off", text: <p>We agree scope, contacts, escalation and approvals.</p> },
            { title: "Connect", text: <p>We connect your log sources, the most important first.</p> },
            { title: "Tune", text: <p>We reduce noise and adjust detections to how your environment normally behaves.</p> },
            { title: "Go live", text: <p>Monitoring starts and your package applies.</p> },
          ]}
        />
      </Section>

      <Section id="packages" title="Managed SOC packages: Comply, Detect and Sentinel" wide>
        <p className="max-w-3xl">
          Our managed SOC packages are set by two questions: when should an analyst be looking, and who may act? All
          three include 24/7 automated detection, 30 days of searchable logs and a 1-year archive.
        </p>
        <CompareTable
          caption="PurpleSOC packages compared"
          head={["", "Comply", "Detect", "Sentinel"]}
          rows={[
            ["Automated detection", "24/7", "24/7", "24/7"],
            ["Analyst review", "Weekly", "Business hours, on-call engineer after hours for critical alerts", "24/7"],
            ["Response", "Guidance only", "After your approval", "Pre-authorised"],
            ["Behaviour and identity analytics", "No", "Yes", "Yes"],
            ["Threat hunting", "No", "Quarterly", "Monthly"],
            ["VAPT (vulnerability assessment and penetration testing)", "No", "Annual external", "External and internal"],
            ["Network detection", "No", "Add-on", "Included"],
            ["Reporting", "Monthly, mapped to FRA and ISO 27001", "Monthly and per incident", "Adds a quarterly review; incident-response hours included"],
          ]}
        />
        <BulletList
          items={[
            <><strong>Choose Comply</strong> if you need evidence of monitoring for audits and your team can act on guidance.</>,
            <><strong>Choose Detect</strong> if you want analysts during your working day and nothing changed without your approval.</>,
            <><strong>Choose Sentinel</strong> if you need analysts at any hour and want containment agreed in advance.</>,
          ]}
        />

        <h3 className={h3}>SOC service levels</h3>
        <p className="max-w-3xl">
          SOC service levels state how fast an alert and a person arrive. P1 means a critical alert. Business hours are
          09:00 to 17:00 in your local working week.
        </p>
        <CompareTable
          caption="PurpleSOC service levels"
          head={["Service level", "Comply", "Detect", "Sentinel"]}
          rows={[
            ["Automated critical (P1) alert", "Within 15 minutes", "Within 15 minutes", "Within 15 minutes"],
            ["Analyst response to P1", "Next business day", "30 minutes; 60 after hours", "30 minutes, 24/7"],
            ["Containment", "Guidance only", "Within 60 minutes of your approval", "Pre-authorised, within 60 minutes"],
            ["Incident report", "No committed report", "3 business days", "2 business days"],
            ["Platform availability", "99.5%", "99.5%", "99.5%"],
          ]}
        />

        <h3 className={h3}>Network detection and response in PurpleSOC</h3>
        <p className="max-w-3xl">
          Network detection and response adds a sensor that watches traffic on your network, so activity that leaves
          little in device logs can still be seen. It is included in Sentinel, available as an add-on to Detect and not
          part of Comply. The limit is one sensor for a single site.
        </p>
        <div className="max-w-3xl">
          <InlineCta secondary={{ href: `${PATH}/questionnaire`, label: "SOC readiness questionnaire" }} />
        </div>
      </Section>

      <Section title="Why a SOC should test what it monitors" tone="tint">
        <p>
          A detection rule that has never met a real weakness is an assumption. We turn findings from your Exposure
          Report and from <PageLink href="/services/penetration-testing">penetration testing</PageLink> into detection
          rules, so monitoring looks for the routes an attacker could actually take into your environment. We call this
          the Purple loop: we test what we monitor.
        </p>
      </Section>

      <Section title="Managed SOC in the UAE, Egypt and Saudi Arabia">
        <p>
          The packages are the same in each market. Who is near you and where the platform runs are not.
          Audit evidence is covered under{" "}
          <PageLink href="/solutions/compliance-audit-readiness">compliance and audit readiness</PageLink>.
        </p>

        <h3 className={h3}>SOC as a service in the UAE</h3>
        <p>
          Your managed SOC in the UAE is served from our Dubai office, on{" "}
          <a className="font-medium text-[#6633cc] underline underline-offset-4" href="tel:+971585159666">+971 58 515 9666</a>.
          The platform is cloud-hosted, so there is no log server for you to house.{" "}
          <PageLink href="/locations/uae">Our services in the UAE</PageLink>.
        </p>

        <h3 className={h3}>SOC as a service in Egypt</h3>
        <p>
          For organisations in Egypt, analysts in Cairo work with you and the platform is hosted at eFinance, so data
          stays in Egypt. The local threat is concrete: PurpleGuard dark web monitoring recorded 50 Egyptian
          organisations posted on ransomware and leak sites from January to November 2026. A managed SOC in Egypt can
          also support the evidence that FRA requirements ask of you. Check the log retention
          period your regulator sets against the standard one-year archive. Call Cairo on{" "}
          <a className="font-medium text-[#6633cc] underline underline-offset-4" href="tel:+201012290303">+20 101 229 0303</a>, or read about{" "}
          <PageLink href="/locations/egypt">our services in Egypt</PageLink>.
        </p>

        <h3 className={h3}>SOC as a service in Saudi Arabia</h3>
        <p>
          We deliver our managed SOC in Saudi Arabia remotely, on a cloud-hosted platform, with no office in the
          Kingdom. Check one rule first. Under NCA ECC-2:2024, control 4-1-3-2, monitoring and operations centres that
          work by remote access must be fully located in Saudi Arabia. It binds government bodies, their affiliates and
          private operators of critical national infrastructure. We do not offer PurpleSOC monitoring to them as a way
          to meet NCA ECC. Nor do we offer it for critical systems
          under NCA CSCC. Organisations regulated by SAMA need its approval before material outsourcing or cloud use.{" "}
          <PageLink href="/locations/saudi-arabia">Our services in Saudi Arabia</PageLink>.
        </p>
      </Section>

      <Section title="Related services: which one do you need?" tone="tint" wide>
        <CardGrid
          cards={[
            { title: "Only endpoints", text: <p><PageLink href={`${PATH}/managed-edr`}>Managed EDR</PageLink> on CrowdStrike Falcon, supplied and run by us.</p> },
            { title: "Only analysts for existing tools", text: <p><PageLink href={`${PATH}/mdr`}>Managed detection and response</PageLink> behind the tools you already run.</p> },
            { title: "Only the log platform", text: <p><PageLink href={`${PATH}/siem-as-a-service`}>SIEM as a service</PageLink>: collection, retention and correlation.</p> },
            {
              title: "Still learning",
              text: (
                <BulletList
                  items={[
                    ...(isPublic(`${PATH}/what-is-a-soc`) ? [
                    <PageLink key="a" href={`${PATH}/what-is-a-soc`}>What a SOC is</PageLink>,
                    <PageLink key="b" href={`${PATH}/what-is-soc-as-a-service`}>How SOC as a service works</PageLink>,
                    <PageLink key="c" href={`${PATH}/managed-soc-vs-in-house-soc`}>Managed or in-house SOC</PageLink>,
                    <PageLink key="d" href={`${PATH}/mdr-vs-edr-vs-xdr`}>MDR vs EDR vs XDR</PageLink>,
                    ] : []),
                    <PageLink key="e" href={`${PATH}/soc-as-a-service-cost`}>What drives SOC cost</PageLink>,
                  ]}
                />
              ),
            },
          ]}
        />
      </Section>

      <FaqSection
        items={[
          {
            question: "Who approves containment?",
            answer: <p>In Detect, you do, and we contain after your approval. In Sentinel you authorise it in advance. In Comply we advise and your team acts.</p>,
          },
          {
            question: "Do we need new hardware?",
            answer: <p>No. You do not need to buy hardware for PurpleSOC.</p>,
          },
          {
            question: "How long does onboarding take?",
            answer: <p>10 business days for up to about 100 users, and 20 for 100 to 500 users.</p>,
          },
          {
            question: "What do you need from us?",
            answer: <p>Named contacts for escalation and approvals, access to the log sources in scope, and someone who can say what is normal in your environment.</p>,
          },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
