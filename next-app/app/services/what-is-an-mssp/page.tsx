import {
  BulletList, CompareTable, ExposureCta, GuideByline, GuideText, PageHero, PageJsonLd, PageLink, Section, SourceLink,
  guideJsonLd, pageMetadata, requirePublic,
} from "@/components/page";

const PATH = "/services/what-is-an-mssp";
const DESCRIPTION =
  "An MSSP runs security operations for other organisations as an ongoing service. What it takes over, what stays with you, and how it differs from an MSP.";

export const metadata = pageMetadata({
  path: PATH,
  title: "What Is an MSSP? Meaning and Role | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "What is an MSSP?",
  ogSubtitle: "Managed security service provider, explained",
  category: "Guide",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "What is an MSSP", url: PATH },
];

const NIST = "https://csrc.nist.gov/glossary/term/mssp";
const CISA = "https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-131a";

export default function WhatIsAnMsspPage() {
  requirePublic(PATH);
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path: PATH, headline: "What is an MSSP?", description: DESCRIPTION })]} />
      <PageHero crumbs={crumbs} eyebrow="Guide" title="What is an MSSP? The managed security service provider explained" cta={false} secondary={null}>
        <p>
          What is a managed security service provider? An MSSP is a company that runs security operations for other
          organisations as an ongoing service: it watches their systems, investigates what looks wrong, helps to contain
          it and reports back, under an agreement that says who does what.
        </p>
      </PageHero>
      <GuideByline path={PATH} />

      <Section title="MSSP meaning: what the letters stand for">
        <p>
          The MSSP meaning is managed security service provider. You will also see &ldquo;managed security services
          provider&rdquo;. Both spellings are in use: the <SourceLink href={NIST}>NIST glossary entry for MSSP</SourceLink>{" "}
          (read on 27 December 2026) lists each of them.
        </p>
      </Section>

      <Section title="What an MSSP does" tone="tint">
        <p>It takes on continuing security work that you would otherwise staff yourself. Depending on the contract:</p>
        <BulletList
          items={[
            "Monitoring logs and devices, and detecting attacks.",
            "Responding to incidents, within the rights you give it.",
            "Protecting endpoints such as laptops and servers.",
            "Operating controls such as firewalls, email filtering and backup.",
            "Testing your defences.",
            "Watching outside your network for leaked data and imitations of your brand.",
            "Reporting what happened and what to change.",
          ]}
        />
      </Section>

      <Section title="What stays with you" wide>
        <p className="max-w-3xl">
          Accountability and business decisions stay with you. According to US government guidance, contracts with
          managed providers should state clearly who owns each security role and responsibility. Below is an example
          from our endpoint detection and response service of how the split may look.
        </p>
        <CompareTable
          caption="Who does what in a managed endpoint service"
          head={["Task", "Provider", "You"]}
          rows={[
            ["Deployment", "Deploys the protection", "Give access to devices"],
            ["Alerts", "Triages them", "Confirm what is normal in your business"],
            ["Containment", "Isolates affected devices", "Approve actions on critical servers"],
            ["Improvement", "Recommends changes", "Act on the recommendations"],
          ]}
        />
        <p className="max-w-3xl text-base">See: <SourceLink href={CISA}>CISA Advisory AA22-131A</SourceLink>, 11 May 2022.</p>
      </Section>

      <Section title="MSSP vs MSP" tone="tint" wide>
        <p className="max-w-3xl">
          <strong>MSP:</strong> runs IT services, but not necessarily security. This means work such as printer
          services, Windows updates and patching, and configuring new devices.
        </p>
        <p className="max-w-3xl">
          <strong>MSSP:</strong> runs security solutions such as firewalls, EDR and SIEM.
        </p>
        <CompareTable
          caption="MSP compared with MSSP"
          head={["Question", "MSP", "MSSP"]}
          rows={[
            ["Main concern", "Systems work and users can do their jobs", "Attacks are prevented, noticed and contained"],
            ["Typical work", "IT operations and support", "Security operations"],
            ["A good month", "Little downtime", "Threats caught early and reported clearly"],
          ]}
        />
        <p className="max-w-3xl">Some companies do both, so ask which team does the security work.</p>
      </Section>

      <Section title="MSSP, SOC, SIEM and MDR: how the terms fit">
        <p>An MSSP is not the same as a SOC: the MSSP is the company, and a SOC is one thing it may run.</p>
        <BulletList
          items={[
            <><strong>SOC:</strong> the team and function that watches and responds.<GuideText href="/services/managed-soc/what-is-a-soc"> See <PageLink href="/services/managed-soc/what-is-a-soc">what a SOC is</PageLink>.</GuideText></>,
            <><strong>SIEM:</strong> the platform that collects and correlates logs, available as <PageLink href="/services/managed-soc/siem-as-a-service">SIEM as a service</PageLink>.</>,
            <><strong>MDR:</strong> a service focused on finding and responding to threats. See <PageLink href="/services/managed-soc/mdr">managed detection and response</PageLink>.</>,
          ]}
        />
        <GuideText href="/services/managed-soc/managed-soc-vs-in-house-soc">
          <p>
            Weighing a provider against your own team? Compare{" "}
            <PageLink href="/services/managed-soc/managed-soc-vs-in-house-soc">a managed and an in-house SOC</PageLink>.
          </p>
        </GuideText>
      </Section>

      <Section title="When an MSSP makes sense, and when it does not" tone="tint">
        <p>It makes sense when:</p>
        <ol className="list-decimal space-y-2 pl-6 marker:text-[#6633cc]">
          <li>Your security staff is limited, and security work keeps getting postponed for lack of resources.</li>
          <li>You have to deploy complex solutions that your team&apos;s technical background does not fully cover.</li>
          <li>Budget constraints limit how many more team members you can hire.</li>
          <li>Time is short: hiring and training a junior would not be done before an audit deadline.</li>
        </ol>
        <p>It makes less sense if the points above do not apply to your organisation.</p>
        <h3 className="text-xl font-semibold text-slate-900">A good fit</h3>
        <BulletList items={["Nobody covers nights and weekends.", "A small IT team carries security on top of everything else.", "Alerts arrive and nobody reads them."]} />
        <h3 className="text-xl font-semibold text-slate-900">A weaker fit</h3>
        <BulletList
          items={[
            "You already run a large SOC of your own with round-the-clock staff.",
            "A rule that applies to you requires monitoring to stay in-house, or inside a particular country, and the provider cannot meet it.",
          ]}
        />
      </Section>

      <Section title="Where to go next">
        <p>
          To shortlist providers, read <PageLink href="/services/how-to-choose-an-mssp">how to choose an MSSP</PageLink>.
          To budget, see <PageLink href="/pricing">MSSP pricing factors</PageLink>. To see what a provider offers, browse{" "}
          <PageLink href="/services">cybersecurity services</PageLink> from <PageLink href="/">PurpleGuard</PageLink>.
        </p>
      </Section>

      <ExposureCta />
    </main>
  );
}
