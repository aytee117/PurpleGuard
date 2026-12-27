import {
  BulletList, CompareTable, ExposureCta, FaqSection, PageHero, PageJsonLd,
  PageLink, Section, pageMetadata, GuideText,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";
import { InlineCta, crumbsFor } from "../_components";

const PATH = "/services/managed-soc/mdr";
const DESCRIPTION =
  "Security experts behind the tools you already run. You decide whether we contain threats at once or ask first. MDR for UAE, Egypt and Saudi Arabia.";
const EVENT = "/events/assume-breach-managed-detection-and-response-for-teams-without-a-24-7-soc";

export const metadata = pageMetadata({
  path: PATH,
  title: "MDR Services in UAE, Egypt & KSA | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "Managed detection and response",
  ogSubtitle: "Experts behind the tools you already run",
  category: "MDR",
});

const h3 = "text-xl font-semibold text-slate-900";
const tel = "font-medium text-[#6633cc] underline underline-offset-4";

export default function MdrPage() {
  const crumbs = crumbsFor("MDR", "mdr");
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[serviceJsonLd({ name: "Managed detection and response (MDR)", description: DESCRIPTION, url: PATH, category: "Managed detection and response" })]}
      />
      <PageHero crumbs={crumbs} eyebrow="MDR" title="Managed detection and response (MDR) services">
        <p>
          Your tools raise alerts. Who reads them when your team is off? With our MDR services, security experts watch
          around the clock behind the tools you already run, where those tools are on our supported list.
        </p>
      </PageHero>

      <Section title="What is managed detection and response at PurpleGuard?">
        <p>
          Managed detection and response is a service, not another product. A team of security experts works behind
          your existing tools, watching them around the clock, finding what matters and acting on it. You do not have
          to build and staff a SOC of your own to get that cover.
        </p>
      </Section>

      <Section title="What the MDR service includes" tone="tint">
        <BulletList
          items={[
            <><strong>Alert management:</strong> alerts from your tools are read and sorted, so real threats are not buried in noise.</>,
            <><strong>Log retention:</strong> records are kept so that an incident can be traced back to where it began.</>,
            <><strong>Threat hunting:</strong> experts look for attacker activity that has not raised an alert.</>,
            <><strong>Threat mitigation:</strong> a confirmed threat is contained, in the way you have chosen.</>,
            <><strong>Reporting:</strong> you see what was found and what was done about it.</>,
          ]}
        />
      </Section>

      <Section title="You decide how far we go" wide>
        <p className="max-w-3xl">
          You choose how much authority the SOC has. This is the decision to make before anything happens, not during
          an incident.
        </p>
        <CompareTable
          caption="The two response modes"
          head={["Mode", "Who acts", "When it suits you"]}
          rows={[
            ["Contain at once", "We contain the threat as soon as we find it", "Nobody on your side can be relied on to answer quickly, and speed matters more than a short interruption"],
            ["Ask first", "We ask, you decide, then action is taken", "Some systems must not be interrupted without your say, and someone can answer us"],
          ]}
        />
        <div className="max-w-3xl">
          <InlineCta secondary={{ href: "/contact", label: "Check whether your tools are supported" }} />
        </div>
      </Section>

      <Section title="Works with the security tools you already run" tone="tint">
        <p>
          MDR covers endpoints, cloud applications and the network. Supported tools include CrowdStrike Falcon and
          SonicWall on endpoints, Microsoft 365 among cloud applications, and SonicWall and Barracuda on the network.
        </p>
        <p>
          For supported tools there is nothing to rip out and replace. We check yours before starting, so send us the
          list of what you run.
        </p>
      </Section>

      <Section title="MDR services in the UAE, Egypt and Saudi Arabia">
        <h3 className={h3}>MDR services in Egypt</h3>
        <p>
          Organisations in Egypt receive escalations in Arabic from our Cairo analysts during Egyptian business hours.
          Call Cairo on <a className={tel} href="tel:+201012290303">+20 101 229 0303</a>.
        </p>
        <h3 className={h3}>MDR services in the UAE</h3>
        <p>
          UAE organisations start with our Dubai office, on{" "}
          <a className={tel} href="tel:+971585159666">+971 58 515 9666</a>. Tell us the tools you run and who on your
          side should be able to approve an action.
        </p>
        <h3 className={h3}>MDR services in Saudi Arabia</h3>
        <p>
          We serve Saudi organisations remotely and have no office in the Kingdom. If you are a government body, an
          affiliate of one or a private operator of critical national infrastructure, NCA ECC-2:2024 requires remote
          monitoring centres to be fully located in Saudi Arabia, and we do not offer MDR as a way to meet it. Nor do we offer it for critical systems
          under NCA CSCC. Organisations regulated by SAMA need its approval before material outsourcing or cloud use.
        </p>
      </Section>

      <Section title="MDR, managed EDR or a managed SOC?" tone="tint">
        <BulletList
          items={[
            <>Keeping your tools and needing people behind them: that is MDR, on this page.</>,
            <>No endpoint tool yet: <PageLink href="/services/managed-soc/managed-edr">managed EDR on CrowdStrike Falcon</PageLink>.</>,
            <>Logs from across your environment, or evidence for auditors: <PageLink href="/services/managed-soc">managed SOC</PageLink>, with its <PageLink href="/services/managed-soc#packages">PurpleSOC packages</PageLink>.</>,
          ]}
        />
        <p>
          <GuideText href="/services/managed-soc/mdr-vs-edr-vs-xdr">For the terms themselves, read <PageLink href="/services/managed-soc/mdr-vs-edr-vs-xdr">MDR vs EDR vs XDR</PageLink>.{" "}</GuideText>
          Our <PageLink href={EVENT}>Assume Breach webinar</PageLink>, delivered in Arabic, covers what happens in the
          hour after an attacker gets in.
        </p>
      </Section>

      <FaqSection
        items={[
          { question: "Do we have to replace our tools?", answer: <p>Not if they are on the supported list. We check that before starting.</p> },
          { question: "Can we approve every action ourselves?", answer: <p>Yes. Choose the mode where the SOC asks first.</p> },
          { question: "Who contacts us, and in which language?", answer: <p>During Egyptian business hours, Cairo analysts escalate in Arabic.</p> },
          { question: "Do we need our own security team?", answer: <p>No. MDR is meant for teams that cannot cover every hour. You still need a named person who can take decisions about your systems.</p> },
          { question: "How is MDR different from antivirus?", answer: <p>Antivirus is software that blocks what it recognises. MDR is people who investigate what your tools report and act on it.</p> },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
