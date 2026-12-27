import {
  BulletList, CompareTable, ExposureCta, FaqSection, PageHero, PageJsonLd, PageLink, Section, StepList, pageMetadata, GuideText,
} from "@/components/page";
import { ORG_ID, WEBSITE_ID } from "@/lib/json-ld";
import { CALENDLY_LINK } from "@/lib/services-data";

const PATH = "/pricing";
const DESCRIPTION =
  "What moves the cost of managed security: what you protect, hours covered by people and response rights. Pricing models and how to get a quote.";

export const metadata = pageMetadata({
  path: PATH,
  title: "MSSP Pricing: What Sets the Cost | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "MSSP pricing: what changes the cost",
  ogSubtitle: "Cost factors, pricing models and quotes",
  category: "Pricing",
});

const crumbs = [{ name: "Home", url: "/" }, { name: "Pricing", url: PATH }];

const webPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "MSSP pricing: what changes the cost",
  description: DESCRIPTION,
  url: `https://www.purpleguard.io${PATH}`,
  isPartOf: { "@id": WEBSITE_ID },
  publisher: { "@id": ORG_ID },
};

export default function PricingPage() {
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[webPage]} />
      <PageHero crumbs={crumbs} eyebrow="Pricing" title="MSSP pricing: what changes the cost"
        secondary={{ href: CALENDLY_LINK, label: "Book a discovery call" }}>
        <p>
          MSSP pricing comes down to three things: what you protect, how many hours are covered by people, and how much
          the provider may do on your behalf.
        </p>
        <p>
          This page gives no figures, because a number without those three facts would mislead you. It shows what to
          count so that a quote can be exact.
        </p>
      </PageHero>

      <Section title="The pricing models you will meet">
        <BulletList
          items={[
            <><strong>Per endpoint.</strong> A recurring charge for each protected device.</>,
            <><strong>Per user.</strong> A recurring charge for each person covered.</>,
            <><strong>Per application or asset.</strong> A recurring charge for each system protected.</>,
            <><strong>Per package.</strong> A recurring charge for a defined level of service.</>,
            <><strong>By scope.</strong> A one-off price for a test or a project with a defined end.</>,
          ]}
        />
      </Section>

      <Section title="Managed security services pricing: what each service is priced on" tone="tint" wide>
        <p className="max-w-3xl">Count these before you ask and the first quote will be much closer.</p>
        <CompareTable
          caption="What to count for each service"
          head={["Service", "Counted by"]}
          rows={[
            [<PageLink key="soc" href="/services/managed-soc#packages">Managed SOC (PurpleSOC)</PageLink>, "Package, users, sites and log sources"],
            [<PageLink key="edr" href="/services/managed-soc/managed-edr">Managed EDR (PurpleSOC Endpoint)</PageLink>, "Endpoints, from 10 devices, on a 12-month or monthly term"],
            [<PageLink key="drp" href="/services/digital-risk-protection">External risk monitoring (PurpleSentry)</PageLink>, "Plan, domains, brand keywords, executives and IP ranges"],
            [<PageLink key="vapt" href="/services/penetration-testing/vapt-cost">Penetration testing (PurpleVAPT)</PageLink>, "IPs, applications, internal or external, and whether Active Directory is in scope"],
            [<PageLink key="inf" href="/services/managed-infrastructure">Managed controls</PageLink>, "Per endpoint, per user, or per application or asset, depending on the control"],
            [<PageLink key="sb" href="/services/managed-infrastructure/small-office-security">Small office (Protect Micro)</PageLink>, "A fixed bundle of a firewall and five devices; more endpoints can be added"],
            [<PageLink key="imp" href="/services/security-implementation">Implementation projects</PageLink>, "The scope of the project"],
          ]}
        />
        <p className="max-w-3xl">
          For more depth, see <PageLink href="/services/managed-soc/soc-as-a-service-cost">SOC as a service cost factors</PageLink>.
        </p>
      </Section>

      <Section title="What raises or lowers the price">
        <p>These are the choices you control.</p>
        <BulletList
          items={[
            "Hours covered by analysts: a weekly review, business hours or 24/7.",
            "Response rights: guidance only, action after your approval, or action you authorise in advance.",
            "The number of users, sites and log sources.",
            "Reports mapped to a particular framework.",
          ]}
        />
      </Section>

      <Section title="What the monthly fee should include" tone="tint">
        <p>Ask any provider to confirm these in writing, so nothing surprises you later. In ours:</p>
        <BulletList
          items={[
            "PurpleSOC: the platform, detection content and onboarding.",
            "PurpleSOC Endpoint: the Falcon licences and console management.",
            "Protect Micro: the firewall hardware, the licences and vendor support.",
          ]}
        />
      </Section>

      <Section title="How to get a quote">
        <StepList
          steps={[
            { title: "Show us where you stand", text: <>Ask for a <PageLink href="/free-exposure-report">free exposure report</PageLink>, or book a call.</> },
            { title: "Agree the scope", text: <>We go through the counts in the table above. You can <PageLink href="/services/managed-soc/questionnaire">size your SOC</PageLink> or <PageLink href="/services/penetration-testing/calculator">scope a penetration test</PageLink> first; both are sizing tools.</> },
            { title: "Receive a proposal", text: "The proposal sets out what is covered and the terms." },
          ]}
        />
        <p>
          <GuideText href="/services/how-to-choose-an-mssp">Comparing providers? Read <PageLink href="/services/how-to-choose-an-mssp">how to choose an MSSP</PageLink>, or{" "}
          <PageLink href="/contact">contact us</PageLink>.{" "}</GuideText>
        </p>
      </Section>

      <FaqSection items={[
        { question: "How much does an MSSP cost?", answer: <p>It depends most on what you protect, the hours covered by people and the response rights you give. We quote once we know those.</p> },
        { question: "Why is there no price list here?", answer: <p>Because the count and the level of coverage decide the figure, and both differ from one organisation to the next.</p> },
        { question: "Is there a bundle for a small office?", answer: <p>Yes, <PageLink href="/services/managed-infrastructure/small-office-security">Protect Micro</PageLink>.</p> },
        { question: "Are we tied to a long contract?", answer: <p>PurpleSOC Endpoint is offered on a 12-month or monthly term. Terms for other services are set in the proposal.</p> },
        { question: "Can we estimate the size ourselves?", answer: <p>Yes. The <PageLink href="/services/managed-soc/questionnaire">SOC questionnaire</PageLink> and the <PageLink href="/services/penetration-testing/calculator">penetration test calculator</PageLink> help you size the work.</p> },
      ]} />

      <ExposureCta title="Get the facts a quote needs" />
    </main>
  );
}
