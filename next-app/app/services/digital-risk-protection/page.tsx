import {
  CompareTable, ExposureCta, FaqSection, PageHero, PageJsonLd, PageLink, Section, SourceLink, StepList, pageMetadata,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";
import { isPublic } from "@/lib/site-routes";

const path = "/services/digital-risk-protection";
const description =
  "We watch risks outside your network in three PurpleSentry plans: Watch, Brand and Protect. No agents, no installation. Start with a free exposure report.";

export const metadata = pageMetadata({
  path,
  title: "Digital Risk Protection Services: PurpleSentry | PurpleGuard",
  description,
  ogTitle: "Digital risk protection: PurpleSentry",
  ogSubtitle: "External risk monitoring in three plans",
  category: "PurpleSentry",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Digital risk protection", url: path },
];

const service = {
  ...serviceJsonLd({ name: "PurpleSentry digital risk protection", description, url: path, category: "Digital risk protection" }),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "PurpleSentry plans",
    itemListElement: ["Sentry Watch", "Sentry Brand", "Sentry Protect"].map((name) => ({ "@type": "Service", name })),
  },
};

const yes = "Included";
const no = "Not included";

const planRows = [
  ["Leaked credentials and infostealer logs", yes, yes, yes],
  ["Dark web, Telegram and leak-site mentions", yes, yes, yes],
  ["IP blacklist checks", yes, yes, yes],
  ["Look-alike domains and phishing sites", no, yes, yes],
  ["Social media impersonation", no, yes, yes],
  ["Fake mobile apps", no, yes, yes],
  ["Takedowns of fraud and impersonation", no, yes, yes],
  ["Internet-facing asset monitoring", no, no, yes],
  ["Attack-surface assessment twice a year", no, no, yes],
  [
    "Fits",
    "SMBs, professional services, manufacturers",
    "Banks, fintechs, insurers, hospitals, airlines, hotels, retail",
    "Groups, hospitals with patient portals, payment companies",
  ],
];

const h3 = "text-xl font-semibold text-slate-900";

export default function DigitalRiskProtectionPage() {
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[service]} />
      <PageHero crumbs={crumbs} eyebrow="PurpleSentry" title="Digital risk protection: PurpleSentry">
        <p>
          PurpleSentry is our digital risk protection service. We watch for the things that threaten you from outside your
          network: leaked passwords, dark web mentions, brand abuse and exposed systems. It is for IT and security managers
          who want an analyst to sort those findings and say what to do next.
        </p>
      </PageHero>

      <Section id="what-is-drp" title="What is digital risk protection?">
        <p>
          Digital risk protection finds and handles risks to your organisation that sit outside your own network. Four kinds
          matter most: leaked credentials, mentions on the dark web, abuse of your brand, and systems exposed to the internet.
        </p>
        <p>
          Tools inside your network see your own traffic and devices. They do not see a password collected from a leak (MITRE
          ATT&amp;CK <SourceLink href="https://attack.mitre.org/techniques/T1589/001/">T1589.001</SourceLink>) or a domain
          registered to look like yours (<SourceLink href="https://attack.mitre.org/techniques/T1583/001/">T1583.001</SourceLink>).
          Both happen somewhere you do not control.
        </p>
      </Section>

      <Section id="plans" title="Digital risk protection services: Watch, Brand and Protect" tone="tint" wide>
        <p className="max-w-3xl">
          Our digital risk protection services come in three plans. Each one includes everything in the plan before it.
        </p>
        <CompareTable
          caption="What each PurpleSentry plan covers"
          head={["Coverage", "Watch", "Brand", "Protect"]}
          rows={planRows}
        />
        <div className="max-w-3xl space-y-5">
          <h3 className={h3}>Sentry Watch</h3>
          <p>
            Choose Watch if your main worry is that staff passwords or company data are already circulating. See the{" "}
            <PageLink href="/services/digital-risk-protection/dark-web-monitoring">dark web monitoring service</PageLink>.
          </p>
          {isPublic("/services/digital-risk-protection/what-is-dark-web-monitoring") && (
            <p>
              New to the subject? Start with{" "}
              <PageLink href="/services/digital-risk-protection/what-is-dark-web-monitoring">what dark web monitoring is</PageLink>.
            </p>
          )}
          <h3 className={h3}>Sentry Brand</h3>
          <p>
            Choose Brand if customers could be fooled by someone posing as you. It adds the search for fakes and the requests
            to remove them. See{" "}
            <PageLink href="/services/digital-risk-protection/brand-protection">brand protection and takedowns</PageLink>.
          </p>
          <h3 className={h3}>Sentry Protect</h3>
          <p>
            Choose Protect if you have many internet-facing systems, sites or portals. See{" "}
            <PageLink href="/services/digital-risk-protection/attack-surface-management">attack surface management</PageLink>.
            Sentry Protect is not Protect Micro: for the firewall and endpoint bundle, see{" "}
            <PageLink href="/services/managed-infrastructure/small-office-security">Protect Micro for small offices</PageLink>.
          </p>
        </div>
      </Section>

      <Section id="how-it-works" title="How external risk monitoring works with PurpleSentry">
        <p>
          External risk monitoring needs very little from you. There are no agents and nothing to install, and the service is
          live within days.
        </p>
        <StepList
          steps={[
            { title: "You set the scope", text: <p>Your domain, brand keywords, executives and IP ranges.</p> },
            {
              title: "We watch and triage",
              text: <p>An analyst checks findings before they reach you. Our local analysts read Arabic content and Telegram.</p>,
            },
            { title: "You receive alerts", text: <p>Analyst-triaged alerts with next steps.</p> },
            { title: "You see the picture", text: <p>Executive reporting that leadership can read.</p> },
          ]}
        />
      </Section>

      <Section id="soc-and-sentry" title="What the SOC sees and what PurpleSentry sees" tone="tint">
        <p>
          A security operations centre watches inside your network. PurpleSentry watches outside it. If you already have a
          SOC, its logs will not tell you that a fake site is collecting your customers’ details.
        </p>
        <p>
          We run both and link them. See our <PageLink href="/services/managed-soc">managed SOC</PageLink>.
        </p>
      </Section>

      <Section id="add-ons" title="Add-ons">
        <p>Two services can be added to a plan:</p>
        <p>
          <strong>Removal of leaked credentials</strong> from criminal markets. We cannot promise that any item will be removed.
        </p>
        <p>
          <strong>BIN and SWIFT monitoring</strong> for banks and fintechs.
          {isPublic("/industries/financial-services") && (
            <> Read more about <PageLink href="/industries/financial-services">security for banks and fintechs</PageLink>.</>
          )}
        </p>
      </Section>

      <FaqSection
        items={[
          {
            question: "Does PurpleSentry need access to our network?",
            answer: <p>No. There are no agents and no installation. It works from your domain, keywords, names and IP ranges.</p>,
          },
          {
            question: "Do you take down any page we dislike?",
            answer: <p>No. Takedowns are for fraud and impersonation only, never for criticism or news.</p>,
          },
          {
            question: "Can leaked credentials be removed?",
            answer: <p>Removal is an add-on. It is never promised, so change the password in any case.</p>,
          },
          {
            question: "We are not sure where to start. Which plan do we need?",
            answer: <p>Start with the free external exposure report. We then recommend a plan based on what it shows.</p>,
          },
        ]}
      />
      <ExposureCta title="Pick a starting point">
        <p>
          The free external exposure report needs only a domain name. It shows leaked credentials, dark web exposure,
          look-alike domains and exposed systems, rated by severity. We go through it in a 30-minute meeting and recommend
          a plan, with no commitment.
        </p>
      </ExposureCta>
    </main>
  );
}
