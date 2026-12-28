import {
  BulletList, CompareTable, ExposureCta, FaqSection, GuideByline, PageHero, PageJsonLd, PageLink,
  Section, Timeline, guideJsonLd, pageMetadata, requirePublic,
} from "@/components/page";
import { Sources } from "../_components/Sources";

const PATH = "/industries/financial-services";
const H1 = "Cybersecurity for banks, fintech and insurers";
const DESCRIPTION =
  "Fake lender sites and apps, what regulators expect in Egypt, Saudi Arabia and the UAE, and what to do first.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Cybersecurity for Banks, Fintech and Insurers | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: H1,
  ogSubtitle: "Customer fraud, regulator rules and a sensible order of work",
  category: "Industries",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Industries", url: "/industries" },
  { name: "Financial services", url: PATH },
];

export default function FinancialServicesPage() {
  requirePublic(PATH);
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path: PATH, headline: H1, description: DESCRIPTION })]} />
      <PageHero crumbs={crumbs} eyebrow="Financial services" title={H1}>
        <p>
          Cybersecurity for banks, fintech firms and insurers has to protect your customers’ trust in
          your name as much as your network. That is what sets financial services cybersecurity apart:
          a fraudster can take money from your customers without ever touching your systems, and a
          supervisor still expects you to show how you run security.
        </p>
      </PageHero>
      <GuideByline path={PATH} />

      <Section title="The attacks that reach customers before they reach you">
        <p>Some fraud never touches your servers. These are common patterns, shown as examples:</p>
        <BulletList
          items={[
            "A look-alike domain carries a copy of your login page, and a text message sends your customers to it.",
            "A fake lender app or social account uses your logo to collect application fees and identity documents.",
            "A customer’s or employee’s password, leaked elsewhere, is tried against your online banking or your staff sign-in.",
          ]}
        />
        <p>
          Supervisors name this too. The SAMA framework asks banks for brand protection, and for
          detection and take-down of malicious apps and websites (control 3.3.13). The Central Bank of
          Egypt framework lists a service that searches the internet, deep web and dark web for leaked
          data (4.2.6.n).
        </p>
        <p>
          The work sits outside your network:{" "}
          <PageLink href="/services/digital-risk-protection/brand-protection">brand protection and takedowns</PageLink>{" "}
          for the imitations, and{" "}
          <PageLink href="/services/digital-risk-protection/dark-web-monitoring">dark web monitoring</PageLink>{" "}
          for the leaked credentials.
        </p>
      </Section>

      <ExposureCta title="Check what already carries your name">
        <p>
          The free external exposure report shows exposed services, leaked credentials and look-alike
          domains. It needs only your domain name.
        </p>
      </ExposureCta>

      <Section title="Cybersecurity for banks: what supervisors expect" tone="tint" wide>
        <p className="max-w-3xl">
          A bank has to show an operation that watches, keeps evidence, tests itself and reports
          incidents. Egypt and Saudi Arabia ask for this in different terms.
        </p>
        <CompareTable
          caption="What bank supervisors expect in Egypt and Saudi Arabia"
          head={["Topic", "Egypt: CBE framework (EG-FinCSF v2.0)", "Saudi Arabia: SAMA Cyber Security Framework"]}
          rows={[
            [
              "Monitoring",
              "Continuous 24x7x365 monitoring (3.1.5.b; guidance in 3.1.7).",
              "Resources for 24x7 event monitoring, with a SIEM (3.3.14).",
            ],
            [
              "Logs",
              "Kept at least 12 months, with at least the latest 3 months immediately available (3.1.5.d).",
              "Adequately protected logs. Control 3.3.14 states no period.",
            ],
            [
              "Testing",
              "Black, grey and white box penetration testing of high-value assets, including core banking and SWIFT interfaces (2.3.5.b).",
              "Annual review and penetration tests of customer and internet-facing services (3.2.4). Independent periodic testing of how effective the SOC is, for example by red teaming (3.3.14).",
            ],
            [
              "Incidents",
              "Reported to EG-FinCIRT in the agreed time period (1.3.5.e).",
              "SAMA IT Risk Supervision is informed immediately when a medium or high incident is identified (3.3.15).",
            ],
            [
              "Outsourcing",
              "Third-party and vendor management, including due diligence, which covers managed security services (5.1).",
              "SAMA approval before material outsourcing and before using cloud services (3.4).",
            ],
          ]}
        />
        <p className="max-w-3xl">
          For Saudi institutions this comes first: any monitoring service you buy depends on that
          approval. Read the detail in our guides to{" "}
          <PageLink href="/solutions/compliance-audit-readiness/egypt-cybersecurity-regulations">Egypt’s cybersecurity regulations</PageLink>{" "}
          and the{" "}
          <PageLink href="/solutions/compliance-audit-readiness/sama-cyber-security-framework">SAMA Cyber Security Framework</PageLink>.
        </p>
        <p className="max-w-3xl">
          In the UAE, financial entities designated as critical fall under the{" "}
          <PageLink href="/solutions/compliance-audit-readiness/uae-information-assurance-standards">UAE Information Assurance Regulation</PageLink>.
          The national CIIP Policy lists banking, insurance, stock exchanges and investments in its
          financial sector. Your compliance owner can confirm what applies to you.
        </p>
        <Sources
          items={[
            { label: "Central Bank of Egypt, EG-FinCSF version 2.0, July 2026", href: "https://www.cbe.org.eg/-/media/project/cbe/page-content/rich-text/cybersecurity/cbe_eg-fincsf-v2,-d-,0_-2026.pdf" },
            { label: "SAMA Cyber Security Framework", href: "https://rulebook.sama.gov.sa/en/cyber-security-framework-2" },
            { label: "UAE Information Assurance Regulation, version 1.1, March 2020", href: "https://assets.u.ae/api/public/content/0375b824125b4796b0e4928f8ab3d3df?v=e0f902e5" },
            { label: "UAE Critical Information Infrastructure Protection Policy", href: "https://assets.u.ae/api/public/content/b0c409a3e65f45859963ab11b28ef62d?v=18865572" },
          ]}
        />
      </Section>

      <Section title="Fintech cybersecurity: a smaller team, the same questions">
        <p>
          Fintech cybersecurity starts with the same questions a bank is asked, and fewer people to
          answer them. Decide who watches your alerts, who tests your app and who calls the regulator.
        </p>
        <h3 className="text-xl font-semibold text-slate-900">A checklist for non-bank finance using fintech in Egypt</h3>
        <p>
          FRA Board Decision 139 of 2023 covers companies licensed, or seeking a licence or approval,
          to use fintech in non-bank finance, and their technology outsourcing providers. Its minimum
          includes:
        </p>
        <BulletList
          items={[
            "A next-generation firewall and a web application firewall.",
            "Monitoring of events on your assets, with a real-time view and reports.",
            "Antivirus and endpoint detection and response (EDR) on every networked computer.",
            "An approved (accredited) penetration test at least once a year, with a copy to the FRA.",
            "Notice to the FRA of security incidents.",
            "Activity logs kept for at least five years.",
          ]}
        />
        <p>
          Note the log period. PurpleSOC packages keep 30 days of searchable logs and a one-year
          archive. That is shorter than the FRA’s five years, and shorter than the three months of
          immediately available logs in the Central Bank of Egypt framework. If either applies to you,
          arrange the longer retention yourself.
        </p>
        <Sources
          items={[
            { label: "Financial Regulatory Authority, Board Decision 139 of 2023 (Arabic)", href: "https://fra.gov.eg/en/%D8%AA%D8%B4%D8%B1%D9%8A%D8%B9%D8%A7%D8%AA-%D8%AA%D9%83%D9%86%D9%88%D9%84%D9%88%D8%AC%D9%8A%D8%A7-%D8%A7%D9%84%D9%85%D8%A7%D9%84%D9%8A%D8%A9/" },
          ]}
        />
      </Section>

      <Section title="Insurers, microfinance and lenders" tone="tint">
        <p>
          Your supervisor, and the list you work from, may differ from a bank’s. In Saudi Arabia,
          insurance and financing companies are SAMA member organisations, but the framework excludes
          some sub-domains for institutions outside banking (section 1.4). Electronic banking services
          (3.3.13) is one of them, although online services for customers still call for multi-factor
          authentication.
        </p>
        <p>
          In Egypt, non-bank finance answers to the Financial Regulatory Authority, not the central
          bank. Insurers and microfinance companies also lend their names to fraudsters without
          meaning to: a false loan offer or policy page needs only your logo and a phone number.
        </p>
      </Section>

      <Section title="A sensible order of work" wide>
        <p>Each step tells you something the next one needs.</p>
        <Timeline
          steps={[
            { title: "See your exposure", text: <p>Start with the free external exposure report, so the plan rests on what an outsider can already see.</p> },
            { title: "Watch your name and credentials", text: <p>PurpleSentry Brand looks for look-alike domains, phishing sites, fake apps and impersonating accounts. Customers meet these first.</p> },
            { title: "Test the apps customers use", text: <p><PageLink href="/services/penetration-testing">Penetration testing with PurpleVAPT</PageLink> shows which weaknesses in your web and mobile services can be exploited.</p> },
            {
              title: "Monitor",
              text: (
                <p>
                  In <PageLink href="/services/managed-soc#packages">the PurpleSOC packages</PageLink>,
                  Comply gives reports mapped to FRA and ISO 27001, and Sentinel gives 24/7 analysts.
                  The standard log archive is one year. For Saudi institutions, monitoring depends on
                  SAMA approval.
                </p>
              ),
            },
            { title: "Cover your devices", text: <p>PurpleSOC Endpoint adds managed EDR on the computers and servers your staff use.</p> },
          ]}
        />
        <p>
          Looking at another sector? Return to <PageLink href="/industries">industries</PageLink>.
        </p>
      </Section>

      <FaqSection
        items={[
          {
            question: "Can you take down a fake app using our name?",
            answer: <p>We request takedowns for fraud and impersonation only, never for criticism or news. The app store decides whether to remove it.</p>,
          },
          {
            question: "Which PurpleSOC package fits an FRA-regulated lender?",
            answer: (
              <p>
                Look at Comply first: its monthly report is mapped to FRA. It supports your work and
                does not replace it. It does not include a penetration test, and its log retention is
                shorter than the FRA’s five years.
              </p>
            ),
          },
        ]}
      />

      <ExposureCta title="See your bank or company from outside">
        <p>
          The report lists what is visible from the internet: exposed services, leaked credentials and
          look-alike domains. There is no commitment.
        </p>
      </ExposureCta>
    </main>
  );
}
