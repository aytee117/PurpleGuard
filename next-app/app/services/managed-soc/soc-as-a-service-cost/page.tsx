import {
  BulletList, CompareTable, ExposureCta, FaqSection, PageHero, PageJsonLd,
  PageLink, Section, SourceLink, pageMetadata, GuideText,
} from "@/components/page";
import { ORG_ID } from "@/lib/json-ld";
import { ROUTES } from "@/lib/site-routes";
import { InlineCta, crumbsFor } from "../_components";

const PATH = "/services/managed-soc/soc-as-a-service-cost";
const H1 = "SOC as a service cost: what drives the price";
const DESCRIPTION =
  "The factors that raise or lower what a SOC costs, what to compare between quotes and how to size yours. No price list: a quote.";

export const metadata = pageMetadata({
  path: PATH,
  title: "SOC as a Service Cost: What Drives the Price | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "SOC as a service cost",
  ogSubtitle: "What drives the price",
  category: "PurpleSOC",
});

export default function SocCostPage() {
  const crumbs = crumbsFor("SOC as a service cost", "soc-as-a-service-cost");
  const updated = ROUTES[PATH].updated;
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: H1,
    description: DESCRIPTION,
    mainEntityOfPage: `https://www.purpleguard.io${PATH}`,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    datePublished: updated,
    dateModified: updated,
  };
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[article]} />
      <PageHero crumbs={crumbs} eyebrow="PurpleSOC" title={H1}>
        <p>
          We give you a quote for your environment, not a price list, so this page has no figures. SOC as a service cost
          depends on the hours a person watches, who acts, how much you have to monitor, how long logs are kept and
          which extras you add.
        </p>
        <p className="text-base">
          Updated <time dateTime={updated}>{new Date(`${updated}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>
        </p>
      </PageHero>

      <Section title="What drives the cost of SOC as a service?" wide>
        <CompareTable
          caption="Cost factors for SOC as a service"
          head={["Factor", "Why it changes the work", "Which way it moves the cost", "In PurpleSOC"]}
          rows={[
            ["Hours a person watches", "Round-the-clock cover needs far more analyst time than a weekly review", "Up from weekly to business hours to 24/7", "Set by the package: Comply, Detect or Sentinel"],
            ["Who acts", "Acting on your systems needs playbooks, agreement and responsibility", "Up from guidance to approved to pre-authorised action", "Set by the package"],
            ["Users, sites and firewalls", "More to connect, tune and investigate", "Up as they grow", "Sizes S (up to about 100 users) and M (100 to 500)"],
            ["Log volume and number of sources", "More data to store and correlate, more integrations to keep healthy", "Up with volume and variety", "The questionnaire asks for both"],
            ["Log retention", "Storage grows with every extra period kept", "Up beyond 30 days searchable plus 1 year", "A longer archive is an add-on"],
            ["Extras", "Separate tools or specialist time", "Up with each one added", "Network sensor, incident-response hours and testing, depending on package"],
            ["Endpoint protection on each device", "Licences and management for every device", "Up with the number of devices", "A separate service"],
          ]}
        />
        <p className="max-w-3xl">
          One package takes more work than another mainly because of the first two rows.{" "}
          <PageLink href="/services/managed-soc#packages">Compare the PurpleSOC packages</PageLink>.
        </p>
        <div className="max-w-3xl">
          <InlineCta />
        </div>
      </Section>

      <Section title="How is managed SOC pricing structured?" tone="tint">
        <p>In managed SOC pricing you will meet these shapes. Each rewards something and punishes something:</p>
        <BulletList
          items={[
            <><strong>Per user:</strong> easy to forecast; poor value if you have few users and many systems.</>,
            <><strong>Per device:</strong> follows what is monitored; can discourage you from connecting everything.</>,
            <><strong>Per log volume:</strong> rewards tidy logging; a noisy system or an incident can raise it.</>,
            <><strong>Per package:</strong> clear service levels; you may pay for something you use little.</>,
          ]}
        />
        <p>
          PurpleSOC is a monthly service, set by package and size. For how pricing works across our other services, see{" "}
          <PageLink href="/pricing">how our pricing works</PageLink>.
        </p>
      </Section>

      <Section title="What makes up SOC cost if you build it yourself?">
        <p>
          An in-house SOC cost has five lines: people for each shift, platform licences, log storage, training and
          testing. The roles and tools behind them follow from what a SOC has to do, as described in{" "}
          <SourceLink href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf">NIST SP 800-53 Rev. 5, IR-4(14)</SourceLink>.
          <GuideText href="/services/managed-soc/managed-soc-vs-in-house-soc">To weigh building against buying, read{" "}
          <PageLink href="/services/managed-soc/managed-soc-vs-in-house-soc">managed or in-house SOC</PageLink>.{" "}</GuideText>
        </p>
      </Section>

      <Section title="How to compare two SOC quotes" tone="tint">
        <p>Put the same questions to each provider:</p>
        <BulletList
          items={[
            "Which hours are covered by people, and which by automation only?",
            "What may the provider do without asking you?",
            "How long are logs searchable, and how long archived?",
            "Is onboarding included?",
            "Which reports do you get, and how often?",
            "What testing is included?",
            "What counts as extra?",
          ]}
        />
        <p>
          On our side, every PurpleSOC package includes onboarding, 30 days of searchable logs with a 1-year archive,
          and an External Exposure Report twice a year.
        </p>
      </Section>

      <Section title="How to get a quote that fits">
        <p>Have these ready:</p>
        <BulletList items={["number of users and sites", "firewalls and servers", "how long you need to keep logs", "audit dates you are working towards"]} />
        <p>
          Then start in one of two ways: size your environment with the questionnaire, or ask for the free report on what
          attackers can see from the internet.
        </p>
        <InlineCta secondary={{ href: "/services/managed-soc/questionnaire", label: "SOC readiness questionnaire" }} />
      </Section>

      <FaqSection
        items={[
          { question: "Why don't you publish prices?", answer: <p>Because the cost depends on the package, your size and your logs. A single figure would be wrong for most readers.</p> },
          { question: "Is onboarding charged separately?", answer: <p>No. Onboarding is included.</p> },
          { question: "Can we start small?", answer: <p>Yes. Comply is the lightest PurpleSOC package.</p> },
          { question: "Does a longer log archive cost more?", answer: <p>Yes. It is an add-on.</p> },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
