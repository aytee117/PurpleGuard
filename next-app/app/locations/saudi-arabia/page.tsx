import {
  CompareTable, ExposureCta, PageHero, PageJsonLd, PageLink, Section, SourceLink, pageMetadata, GuideText,
} from "@/components/page";
import { ORG_ID, WEBSITE_ID, serviceJsonLd } from "@/lib/json-ld";
import { isPublic } from "@/lib/site-routes";

const PATH = "/locations/saudi-arabia";
const URL = `https://www.purpleguard.io${PATH}`;
const DESCRIPTION =
  "Served remotely from Dubai and Cairo: external risk monitoring, penetration testing, managed EDR and SOC work. Free exposure report.";
const HUB = "/solutions/compliance-audit-readiness";
const NCA_ECC = "https://nca.gov.sa/en/regulatory-documents/controls-list/ecc/";

export const metadata = pageMetadata({
  path: PATH,
  title: "Managed Security Services in Saudi Arabia | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "Managed security services for Saudi Arabia",
  ogSubtitle: "Delivered remotely",
  category: "Saudi Arabia",
});

const crumbs = [{ name: "Home", url: "/" }, { name: "Saudi Arabia", url: PATH }];

const data = [
  { "@context": "https://schema.org", "@type": "WebPage", name: "Managed security services in Saudi Arabia", description: DESCRIPTION, url: URL, isPartOf: { "@id": WEBSITE_ID }, publisher: { "@id": ORG_ID } },
  {
    ...serviceJsonLd({ name: "Managed security services for Saudi Arabia", description: DESCRIPTION, url: PATH }),
    areaServed: { "@type": "Country", name: "Saudi Arabia" },
  },
];

// A guide that is not published yet points to the compliance hub instead.
const guide = (slug: string, label: string) => (
  <PageLink href={isPublic(`${HUB}/${slug}`) ? `${HUB}/${slug}` : HUB}>{label}</PageLink>
);

export default function SaudiArabiaPage() {
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={data} />
      <PageHero crumbs={crumbs} eyebrow="Saudi Arabia" title="Managed security services in Saudi Arabia, delivered remotely"
        secondary={{ href: "tel:+971585159666", label: "Call Dubai: +971 58 515 9666" }}>
        <p>
          We offer managed security services to organisations in Saudi Arabia from our Dubai and Cairo offices. The work is
          done remotely: we have no office in the Kingdom.
        </p>
      </PageHero>

      <Section title="What we can run for you remotely" wide>
        <p className="max-w-3xl">
          These four services need nobody on site. The last column says where a rule may stop one.
        </p>
        <CompareTable
          caption="Services delivered remotely and what we need from you"
          head={["Service", "What we need from you", "Note"]}
          rows={[
            [<PageLink key="a" href="/services/digital-risk-protection">Digital risk protection (PurpleSentry)</PageLink>, "Your domain", "No agents and no installation"],
            [<PageLink key="b" href="/services/penetration-testing">External penetration testing</PageLink>, "An authorised scope", "A test with a defined end"],
            [<PageLink key="c" href="/services/managed-soc/managed-edr">Managed EDR</PageLink>, "The Falcon sensor on your devices", "Monitored from outside the Kingdom: see the check below"],
            [<PageLink key="d" href="/services/managed-soc">Managed SOC</PageLink>, "A collector and your log sources", "Monitored from outside the Kingdom and not offered as meeting NCA ECC: see the check below"],
          ]}
        />
      </Section>

      <Section title="Check your NCA scope before you outsource monitoring" tone="tint">
        <p>
          Before you outsource security monitoring, check the location rules of the framework that applies to you,
          starting with the <SourceLink href={NCA_ECC}>National Cybersecurity Authority&apos;s Essential Cybersecurity Controls</SourceLink>,
          and tell us the answer before we scope any work.
        </p>
        <p>
          For systems classed as critical under CSCC, we do not offer monitoring: the 2026 controls (Arabic; our translation)
          bar remote access from outside the Kingdom and require national companies for managed services. Institutions regulated by SAMA should check whether they need
          its approval before they outsource a service or move it to the cloud.
        </p>
      </Section>

      <Section title="Cyber security in Saudi Arabia: the frameworks you will be asked about" wide>
        <p className="max-w-3xl">
          Questions on cyber security in Saudi Arabia usually lead to four documents. Our reports can support your work on
          them; they do not make you compliant. See{" "}
          <PageLink href={HUB}>compliance and audit readiness</PageLink>.
        </p>
        <CompareTable
          caption="Saudi cybersecurity frameworks"
          head={["Framework", "Issuer", "Who it is for"]}
          rows={[
            [guide("nca-ecc", "Essential Cybersecurity Controls (ECC)"), "National Cybersecurity Authority", "Government bodies, their affiliates, and private operators of critical national infrastructure; others are encouraged to use it"],
            [guide("nca-ccc-cscc", "Cloud Cybersecurity Controls (CCC)"), "National Cybersecurity Authority", "Cloud service providers and their tenants, as an extension of the ECC"],
            [guide("nca-ccc-cscc", "Critical Systems Cybersecurity Controls (CSCC)"), "National Cybersecurity Authority", "Organisations with systems classed as critical"],
            [guide("sama-cyber-security-framework", "Cyber Security Framework"), "Saudi Central Bank (SAMA)", "Organisations regulated by SAMA, such as banks and insurers"],
          ]}
        />
      </Section>

      <Section title="Do you have an office in Riyadh?" tone="tint">
        <p>
          No, we are not a cyber security company with premises in Riyadh. We meet online, and you reach us on the Dubai number,{" "}
          <a href="tel:+971585159666" className="font-medium text-[#6633cc] underline underline-offset-4">+971 58 515 9666</a>.
        </p>
        <p>
          See <PageLink href="/contact">all ways to contact us</PageLink>.{" "}
          <GuideText href="/services/how-to-choose-an-mssp">Our guide explains <PageLink href="/services/how-to-choose-an-mssp">how to choose an MSSP</PageLink>.{" "}</GuideText>
        </p>
      </Section>

      <Section title="Start with what is visible from outside">
        <p>
          The first step needs nothing but a domain name. Ask for a <PageLink href="/free-exposure-report">free exposure report</PageLink>,
          and we show you the findings in a 30-minute online meeting. There is no commitment.
        </p>
      </Section>

      <ExposureCta title="A remote start, with no site visit" />
    </main>
  );
}
