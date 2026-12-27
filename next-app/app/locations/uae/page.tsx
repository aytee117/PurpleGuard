import {
  BulletList, CompareTable, ExposureCta, FaqSection, PageHero, PageJsonLd, PageLink, Section, StepList, pageMetadata, GuideText,
} from "@/components/page";
import { ORG_ID, WEBSITE_ID, serviceJsonLd } from "@/lib/json-ld";
import { isPublic } from "@/lib/site-routes";

const PATH = "/locations/uae";
const URL = `https://www.purpleguard.io${PATH}`;
const DESCRIPTION =
  "A Dubai office, +971 58 515 9666. Managed SOC, EDR, digital risk protection, penetration testing and controls. Free exposure report.";
const HUB = "/solutions/compliance-audit-readiness";

export const metadata = pageMetadata({
  path: PATH,
  title: "Cyber Security Company in Dubai, UAE | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "Cyber security company in Dubai",
  ogSubtitle: "For organisations across the UAE",
  category: "UAE",
});

const crumbs = [{ name: "Home", url: "/" }, { name: "UAE", url: PATH }];

const data = [
  { "@context": "https://schema.org", "@type": "WebPage", name: "Cyber security company in Dubai, UAE", description: DESCRIPTION, url: URL, isPartOf: { "@id": WEBSITE_ID }, publisher: { "@id": ORG_ID } },
  {
    ...serviceJsonLd({ name: "Managed security services in the UAE", description: DESCRIPTION, url: PATH }),
    areaServed: { "@type": "Country", name: "United Arab Emirates" },
  },
  { "@context": "https://schema.org", "@type": "Place", "@id": "https://www.purpleguard.io/#office-dubai", url: URL },
];

// A guide that is not published yet points to the compliance hub instead.
const guideOrHub = (path: string) => (isPublic(path) ? path : HUB);

export default function UaePage() {
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={data} />
      <PageHero crumbs={crumbs} eyebrow="United Arab Emirates" title="Cyber security company in Dubai for organisations across the UAE"
        secondary={{ href: "tel:+971585159666", label: "Call Dubai: +971 58 515 9666" }}>
        <p>
          PurpleGuard is a cyber security company in Dubai. PurpleGuard FZCO was established in the Dubai Silicon Oasis
          free zone in 2024, so you contract with a UAE company. It is part of MH-Enterprise.
        </p>
        <p>Call our Dubai office on <a href="tel:+971585159666" className="underline underline-offset-4">+971 58 515 9666</a>.</p>
      </PageHero>

      <Section title="Managed security services in the UAE: what we run">
        <BulletList
          items={[
            <><PageLink href="/services/managed-soc">Managed SOC</PageLink>: choose how many hours analysts cover, from a weekly review to round the clock.</>,
            <><PageLink href="/services/managed-soc/managed-edr">Managed EDR</PageLink> on CrowdStrike Falcon, for staff laptops wherever in the Emirates they work.</>,
            <><PageLink href="/services/digital-risk-protection">Digital risk protection</PageLink>: leaked logins and copies of your brand, followed up by analysts.</>,
            <><PageLink href="/services/penetration-testing">Penetration testing</PageLink> by our own team, with findings mapped to recognised standards.</>,
            <>Managed controls such as firewalls, email security and backup, listed with <PageLink href="/services">all our services</PageLink>.</>,
          ]}
        />
      </Section>

      <Section title="How delivery works from Dubai" tone="tint">
        <p>For managed security services in Dubai and the other emirates, a managed SOC starts in four steps over 10 to 20 business days, depending on size.</p>
        <StepList
          steps={[
            { title: "Kick-off", text: "We agree scope, contacts and who may approve what." },
            { title: "Connect", text: "Your log sources are connected to the cloud-hosted platform." },
            { title: "Tune", text: "We reduce noise until alerts reflect how your business really works." },
            { title: "Go live", text: "Monitoring starts under the package you chose." },
          ]}
        />
        <p>Business hours follow your local working week, 09:00 to 17:00. You can deal with us in Arabic or English.</p>
      </Section>

      <Section title="UAE frameworks our reports can support" wide>
        <p className="max-w-3xl">
          Buyers often ask a cyber security company in the UAE whether its reports help with an auditor. Ours are aligned
          to, or support your work on, the following. They do not certify you.
        </p>
        <CompareTable
          caption="UAE frameworks and how we help"
          head={["Framework", "Who issues or leads it", "How we help"]}
          rows={[
            ["TDRA requirements", "Telecommunications and Digital Government Regulatory Authority", "Reporting that supports your evidence"],
            ["UAE Cyber Security Council guidance", "UAE Cyber Security Council", "Reporting that supports your evidence"],
            [<PageLink key="ia" href={guideOrHub(`${HUB}/uae-information-assurance-standards`)}>UAE Information Assurance Standards</PageLink>, "Telecommunications and Digital Government Regulatory Authority", "Monitoring and testing aligned to the standards"],
            ["ISO 27001", "ISO and IEC", "Reports and test findings that support your controls"],
            [<PageLink key="adhics" href={guideOrHub(`${HUB}/adhics`)}>ADHICS (Abu Dhabi healthcare)</PageLink>, "Department of Health, Abu Dhabi", "We help you prepare"],
          ]}
        />
        <p className="max-w-3xl">Start at <PageLink href={HUB}>compliance and audit readiness</PageLink>.</p>
      </Section>

      <Section title="Comparing cybersecurity companies in Dubai and the UAE" tone="tint">
        <p>Four checks narrow a long list of providers.</p>
        <BulletList
          items={[
            <><strong>Contract.</strong> Which entity signs, and is it registered in the UAE?</>,
            <><strong>People.</strong> Which hours are covered by analysts rather than software?</>,
            <><strong>Authority.</strong> What may the company do during an incident without phoning you?</>,
            <><strong>Location.</strong> Where is your data, and where do the analysts work?</>,
          ]}
        />
        <p><GuideText href="/services/how-to-choose-an-mssp">The full list is in <PageLink href="/services/how-to-choose-an-mssp">how to choose an MSSP</PageLink>.{" "}</GuideText>To reach us, see <PageLink href="/contact">our contact details</PageLink>.</p>
      </Section>

      <FaqSection items={[
        { question: "Do you have an office in the UAE?", answer: <p>Yes, in Dubai.</p> },
        { question: "Do you work outside Dubai, in Abu Dhabi and the other emirates?", answer: <p>Yes. The service covers the whole UAE.</p> },
        { question: "Where is our data hosted?", answer: <p>The platform is cloud-hosted. If you have location requirements, tell us before we scope the work.</p> },
        { question: "Can you help us prepare for ADHICS?", answer: <p>Yes, we help you prepare; see <PageLink href={guideOrHub(`${HUB}/adhics`)}>compliance support</PageLink>.</p> },
      ]} />

      <ExposureCta title="Talk to our Dubai office">
        <p>
          Call +971 58 515 9666 or write to hello@purpleguard.io. A free exposure report for your company domain is a
          practical first step.
        </p>
      </ExposureCta>
    </main>
  );
}
