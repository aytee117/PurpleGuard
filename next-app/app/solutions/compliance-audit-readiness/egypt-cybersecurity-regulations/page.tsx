import {
  BulletList, CompareTable, ExposureCta, FaqSection, GuideByline, PageHero, PageJsonLd, PageLink,
  Section, SourceLink, guideJsonLd, pageMetadata, requirePublic,
} from "@/components/page";
import { H3, InlineCta, Sources, SupportTable, hubCrumbs } from "../_components/guide-parts";

const path = "/solutions/compliance-audit-readiness/egypt-cybersecurity-regulations";
const title = "Egypt Cybersecurity Regulations: CBE, FRA | PurpleGuard";
const description =
  "Which Egyptian cybersecurity rule applies to you: the 2026 CBE framework, FRA Decision 139, data breach reporting and EG-CERT.";
const headline = "Cybersecurity compliance in Egypt";
const cbe = "https://www.cbe.org.eg/-/media/project/cbe/page-content/rich-text/cybersecurity/cbe_eg-fincsf-v2,-d-,0_-2026.pdf";
const fra = "https://fra.gov.eg/en/%D8%AA%D8%B4%D8%B1%D9%8A%D8%B9%D8%A7%D8%AA-%D8%AA%D9%83%D9%86%D9%88%D9%84%D9%88%D8%AC%D9%8A%D8%A7-%D8%A7%D9%84%D9%85%D8%A7%D9%84%D9%8A%D8%A9/";

export const metadata = pageMetadata({
  path, title, description,
  ogTitle: "Egypt cybersecurity regulations", ogSubtitle: "CBE, FRA and data protection", category: "Guide",
});

export default function EgyptRegulationsGuide() {
  requirePublic(path);
  const crumbs = hubCrumbs("Egypt cybersecurity regulations", path);
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path, headline, description })]} />
      <PageHero
        crumbs={crumbs} eyebrow="Egypt" title={headline}
        secondary={{ href: "/contact", label: "Contact our Cairo office" }}
      >
        <p>
          Cybersecurity compliance in Egypt has no single rulebook. What applies to you depends on who regulates you and
          what data you hold. Start with the table below, then read the section for your regulator.
        </p>
      </PageHero>
      <GuideByline path={path} />

      <Section title="Egypt cybersecurity regulations: which one applies to you?" wide>
        <CompareTable
          caption="Egyptian cybersecurity rules by type of organisation"
          head={["If you are", "Regulator or law", "Document", "Date"]}
          rows={[
            ["A bank, payment company, credit bureau, money transfer or exchange company", "Central Bank of Egypt (CBE)", "Egyptian Financial Cybersecurity Framework, version 2.0", "July 2026"],
            ["A non-bank finance company using financial technology, or a technology outsourcing provider to one", "Financial Regulatory Authority (FRA)", "FRA Board Decision 139 of 2023", "21 June 2023"],
            ["Any organisation processing personal data (with exclusions, see below)", "Personal Data Protection Law", "Law 151 of 2020", "July 2020"],
            ["Any organisation, for cybercrime", "Information Technology Crimes Law", "Law 175 of 2018", "2018"],
          ]}
        />
      </Section>

      <Section id="cbe" title="The CBE cybersecurity framework (EG-FinCSF v2.0)" tone="tint">
        <p>
          The CBE cybersecurity framework is in its second edition, dated July 2026. It was issued under Law 194 of 2020,
          and licensed entities are obliged to apply and implement its controls. It covers banks, payment operators and
          providers, credit bureaus, money transfer and exchange companies and other entities under CBE supervision.
        </p>
        <p>Its five domains are:</p>
        <BulletList items={[
          "Governance and Oversight",
          "Cyber Risk and Resilience",
          "Cyber Defence",
          "Cyber Technology and Operations Capabilities",
          "Outsourcing and Vendor Management",
        ]} />
        <p>
          It draws on the NIST Cybersecurity Framework, NIST 800-53, PCI DSS, ISO 27001 and the CIS Controls, and uses a
          maturity model with five levels.
        </p>
        <H3>What it asks of monitoring and testing</H3>
        <BulletList items={[
          "Its implementation guidance describes a real-time monitoring standard with qualified staff providing 24x7x365 coverage (3.1.7).",
          "Logs are retained for at least 12 months, with at least the latest 3 months immediately available for analysis (3.1.5.d).",
          "Black box, grey box and white box penetration testing of high-value assets (2.3.5.b).",
          "Cybersecurity incidents are reported to EG-FinCIRT within the agreed time (1.3.5).",
          "A service searches the internet, deep web and dark web for leaked data or access offered for sale (4.2.6.n).",
          "Managed security providers fall within vendor management (5.1).",
        ]} />
      </Section>

      <Section id="fra" title="FRA cybersecurity rules for non-bank finance (Decision 139 of 2023)" wide>
        <p className="max-w-3xl">
          The FRA cybersecurity rules apply to companies licensed, or seeking a licence or approval, to use
          financial technology in non-bank finance under Law 5 of 2022, and to providers that offer technology
          outsourcing for it.
        </p>
        <CompareTable
          caption="Main FRA requirements under Decision 139 of 2023"
          head={["Requirement", "Detail"]}
          rows={[
            ["Network protection", "A next-generation firewall and a web application firewall"],
            ["Monitoring", "Monitoring of events on assets, with a real-time view and aggregated reports"],
            ["Endpoints", "Antivirus and endpoint detection and response on every computer connected to the company network"],
            ["Penetration testing", "An approved (accredited) test at least once a year, with a copy to the FRA"],
            ["Incidents", "Notify the FRA of information security breaches"],
            ["Activity logs", "Kept for at least five years"],
            ["Customer data", "The customer database is inside Egypt"],
            ["Encryption", "Database encryption in line with international standards"],
          ]}
        />
        <p className="max-w-3xl">
          The governance, technology risk and cybersecurity frameworks annexed to the decision are guidance. The FRA sets
          the minimum to follow case by case. We read the decision in Arabic; check the{" "}
          <SourceLink href={fra}>original text</SourceLink> for your case.
        </p>
      </Section>

      <Section id="data-breaches" title="Personal data breaches: the 72-hour rule" tone="tint">
        <p>
          Under article 7 of Law 151 of 2020, controllers and processors tell the Personal Data Protection Center of a
          breach within 72 hours of learning of it. Where national security is concerned, they report immediately. The
          people concerned are told within three working days of that report.
        </p>
        <p>
          Personal data held by the Central Bank of Egypt and the entities it supervises falls outside this law, except
          for money transfer and exchange companies.
        </p>
      </Section>

      <Section title="What NTRA and EG-CERT do">
        <p>
          The National Telecom Regulatory Authority (NTRA) established the Egyptian Computer Emergency Readiness Team,
          EG-CERT, in April 2009. EG-CERT monitors cybersecurity status, responds to incidents, analyses digital evidence
          and analyses malware. It is not the incident reporting line for banks under the CBE framework: that is
          EG-FinCIRT.
        </p>
      </Section>

      <Section title="Where PurpleGuard supports this work" tone="tint" wide>
        <SupportTable
          caption="Egyptian requirements and PurpleGuard services"
          head={["Requirement", "Service", "Note"]}
          reviewedBy="No regulator"
          rows={[
            ["FRA: firewall and web application firewall", <><PageLink href="/services/managed-infrastructure/managed-firewall">Managed firewall</PageLink> and <PageLink href="/services/managed-infrastructure/managed-waf">managed WAF</PageLink></>, "We run the controls; you stay accountable for them"],
            ["FRA: antivirus and EDR", <PageLink key="e" href="/services/managed-soc/managed-edr">PurpleSOC Endpoint</PageLink>, "Managed endpoint detection and response"],
            ["FRA annual test; CBE penetration testing", <PageLink key="v" href="/services/penetration-testing">Penetration testing</PageLink>, "Confirm with the FRA that the test qualifies; you send the copy"],
            ["Event monitoring", <PageLink key="s" href="/services/managed-soc#packages">PurpleSOC</PageLink>, "Hosted at eFinance, so data stays in Egypt. 24/7 analysts are in the Sentinel package only"],
            ["Report mapping", "PurpleSOC Comply", "The monthly report is mapped to FRA and ISO 27001"],
            ["CBE: searching for leaked data", <PageLink key="d" href="/services/digital-risk-protection/dark-web-monitoring">Dark web monitoring</PageLink>, "Delivered by PurpleSentry"],
          ]}
        />
        <p className="max-w-3xl">
          <strong>Mind the log retention gap.</strong> The standard PurpleSOC package keeps 30 days of searchable logs and
          a one-year archive. That is shorter than the FRA’s five years, and shorter than the CBE’s three months of
          readily available logs. Do not rely on the standard package for either period: arrange longer retention
          yourself.
        </p>
        <p className="max-w-3xl">
          Related reading: <PageLink href="/industries/financial-services">security for banks and fintechs</PageLink>,{" "}
          <PageLink href="/solutions/compliance-audit-readiness/iso-27001">ISO 27001</PageLink> and{" "}
          <PageLink href="/locations/egypt">PurpleGuard in Egypt</PageLink>.
        </p>
        <InlineCta>See what is visible from the internet about your company before your next annual test.</InlineCta>
      </Section>

      <FaqSection items={[
        { question: "Is the CBE framework mandatory?", answer: <p>Yes, for licensed entities under CBE supervision.</p> },
        { question: "How often must a fintech run a penetration test?", answer: <p>At least once a year under FRA Decision 139 of 2023: an approved (accredited) test, with a copy to the FRA.</p> },
        {
          question: "Who do banks report incidents to?",
          answer: (
            <p>
              EG-FinCIRT. The CBE publishes a page on{" "}
              <SourceLink href="https://www.cbe.org.eg/en/cybersecurity/report-an-incident">reporting an incident</SourceLink>.
            </p>
          ),
        },
      ]} />

      <Sources items={[
        { title: "Egyptian Financial Cybersecurity Framework (EG-FinCSF) version 2.0", detail: "Central Bank of Egypt, July 2026.", href: cbe },
        { title: "CBE cybersecurity page", detail: "Page updated 23 November 2026.", href: "https://www.cbe.org.eg/en/cybersecurity" },
        { title: "FRA Board Decision 139 of 2023 (Arabic)", detail: "21 June 2023, published in Al-Waqa’i’ al-Misriyya, supplement (a) to issue 150, 11 July 2023.", href: fra },
        { title: "Personal Data Protection Law 151 of 2020 (Arabic)", detail: "Official Gazette, issue 28 bis (h), 15 July 2020.", href: "https://mcit.gov.eg/Upcont/Documents/Reports%20and%20Documents_1232021000_Law_No_151_2020_Personal_Data_Protection.pdf" },
        { title: "About EG-CERT", detail: "Egyptian Computer Emergency Readiness Team.", href: "https://egcert.eg/about-us/" },
      ]} />

      <ExposureCta title="Know your exposure in advance">
        <p>
          The free external exposure report shows exposed services, leaked credentials and weak spots. It is not a CBE
          or FRA assessment. You can also reach our Cairo office on +20 101 229 0303.
        </p>
      </ExposureCta>
    </main>
  );
}
