import {
  CompareTable, ExposureCta, FaqSection, PageHero, PageJsonLd, PageLink, Section, pageMetadata, GuideText,
} from "@/components/page";
import { ServiceCards } from "@/components/service-lines/ServiceCards";
import { collectionPageJsonLd } from "@/lib/json-ld";
import { CALENDLY_LINK } from "@/lib/services-data";

const PATH = "/services";
const DESCRIPTION =
  "Managed SOC, EDR, external risk monitoring, penetration testing, security controls and projects. Find the one you need. Free exposure report.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Cybersecurity Services We Run for You | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "Cybersecurity services",
  ogSubtitle: "Run, test and watch",
  category: "Services",
});

const crumbs = [{ name: "Home", url: "/" }, { name: "Services", url: PATH }];

const itemList = [
  ["Managed SOC", "/services/managed-soc"],
  ["Managed EDR", "/services/managed-soc/managed-edr"],
  ["Managed detection and response", "/services/managed-soc/mdr"],
  ["SIEM as a service", "/services/managed-soc/siem-as-a-service"],
  ["Digital risk protection", "/services/digital-risk-protection"],
  ["Dark web monitoring", "/services/digital-risk-protection/dark-web-monitoring"],
  ["Brand protection", "/services/digital-risk-protection/brand-protection"],
  ["Attack surface management", "/services/digital-risk-protection/attack-surface-management"],
  ["Penetration testing", "/services/penetration-testing"],
  ["Red teaming", "/services/penetration-testing/red-teaming"],
  ["Managed infrastructure", "/services/managed-infrastructure"],
  ["Managed firewall", "/services/managed-infrastructure/managed-firewall"],
  ["Managed WAF", "/services/managed-infrastructure/managed-waf"],
  ["Email security", "/services/managed-infrastructure/email-security"],
  ["Backup and disaster recovery", "/services/managed-infrastructure/backup-disaster-recovery"],
  ["Identity and access management", "/services/managed-infrastructure/identity-access-management"],
  ["SASE and ZTNA", "/services/managed-infrastructure/sase-ztna"],
  ["Endpoint management", "/services/managed-infrastructure/endpoint-management"],
  ["Small office security", "/services/managed-infrastructure/small-office-security"],
  ["Security implementation", "/services/security-implementation"],
].map(([name, url]) => ({ name, url }));

export default function ServicesPage() {
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[collectionPageJsonLd({ name: "Cybersecurity services", description: DESCRIPTION, url: PATH, items: itemList })]} />
      <PageHero crumbs={crumbs} eyebrow="Services" title="Cybersecurity services we run, test and watch"
        secondary={{ href: CALENDLY_LINK, label: "Book a discovery call" }}>
        <p>
          Our cybersecurity services come in two kinds. Managed services recur: detection, external monitoring and the
          operation of your security controls. Tests and projects are one-off: a penetration test or a platform
          deployment with a defined end.
        </p>
        <p>
          <GuideText href="/services/how-to-choose-an-mssp">New to the model? Read <PageLink href="/services/what-is-an-mssp">what an MSSP does</PageLink> or{" "}
          <PageLink href="/services/how-to-choose-an-mssp">how to choose an MSSP</PageLink>.{" "}</GuideText>Budgeting? See{" "}
          <PageLink href="/pricing">how pricing works</PageLink>.
        </p>
      </PageHero>

      <Section title="Which service do you need?" wide>
        <p className="max-w-3xl">
          Start from your situation. These cyber security services can be bought separately, so pick the line that
          sounds like you.
        </p>
        <CompareTable
          caption="Which service fits which situation"
          head={["Your situation", "Service", "What you receive"]}
          rows={[
            ["Nobody reads our alerts at night", <PageLink key="a" href="/services/managed-soc">Managed SOC, Sentinel package</PageLink>, "Analysts on duty 24/7 who act on authority you gave in advance"],
            ["We need evidence for an auditor or regulator", <PageLink key="b" href="/services/managed-soc">Managed SOC, Comply package</PageLink>, "A monthly report mapped to FRA and ISO 27001"],
            ["We have tools but not the people", <PageLink key="c" href="/services/managed-soc/mdr">Managed detection and response</PageLink>, "Experts working behind the tools you already run"],
            ["Laptops and servers are our main worry", <PageLink key="d" href="/services/managed-soc/managed-edr">Managed EDR</PageLink>, "Endpoint protection run and triaged for you"],
            ["Someone is faking our brand, or passwords have leaked", <PageLink key="e" href="/services/digital-risk-protection">Digital risk protection</PageLink>, "Alerts from outside your network, with next steps"],
            ["A customer or regulator asks for a test", <PageLink key="f" href="/services/penetration-testing">Penetration testing</PageLink>, "A report of findings and how to fix them"],
            ["Small office, no security staff", <PageLink key="g" href="/services/managed-infrastructure/small-office-security">Protect Micro</PageLink>, "A managed firewall and protection for five devices"],
            ["We bought a platform and need it deployed", <PageLink key="h" href="/services/security-implementation">Implementation project</PageLink>, "Design, deployment, tuning and handover"],
            ["We do not know", <PageLink key="i" href="/free-exposure-report">Free exposure report</PageLink>, "What attackers can see about you from the internet"],
          ]}
        />
      </Section>

      <Section title="Detect and respond" tone="tint" wide>
        <ServiceCards cards={[
          { mark: "soc", title: "Managed SOC (PurpleSOC)", text: "Three packages, Comply, Detect and Sentinel, that differ in analyst hours and response rights.", href: "/services/managed-soc", linkText: "Managed SOC packages" },
          { mark: "edr", title: "Managed EDR (PurpleSOC Endpoint)", text: "Built on CrowdStrike Falcon, with a global 24/7 managed detection team behind our analysts.", href: "/services/managed-soc/managed-edr", linkText: "Managed EDR" },
          { title: "Managed detection and response (MDR)", text: "Experts behind your existing tools. You decide whether we contain at once or ask first.", href: "/services/managed-soc/mdr", linkText: "Managed detection and response" },
          { title: "SIEM as a service", text: "Log collection and correlation on an Open XDR platform that we run.", href: "/services/managed-soc/siem-as-a-service", linkText: "SIEM as a service" },
        ]} />
      </Section>

      <Section title="Watch what is outside your network" wide>
        <ServiceCards cards={[
          { mark: "sentry", title: "Digital risk protection (PurpleSentry)", text: "Three plans, Watch, Brand and Protect. No agents and no installation.", href: "/services/digital-risk-protection", linkText: "Digital risk protection" },
          { title: "Dark web monitoring", text: "Leaked credentials and mentions on dark web, Telegram and leak sites.", href: "/services/digital-risk-protection/dark-web-monitoring", linkText: "Dark web monitoring" },
          { title: "Brand protection", text: "Look-alike domains, phishing sites, social impersonation, fake apps and takedowns.", href: "/services/digital-risk-protection/brand-protection", linkText: "Brand protection" },
          { title: "Attack surface management", text: "Your internet-facing assets watched, with an assessment twice a year.", href: "/services/digital-risk-protection/attack-surface-management", linkText: "Attack surface management" },
        ]} />
      </Section>

      <Section title="Test your defences" tone="tint" wide>
        <ServiceCards cards={[
          { mark: "vapt", title: "Penetration testing (PurpleVAPT)", text: "Done by our in-house team, including configuration review and breach and attack simulation.", href: "/services/penetration-testing", linkText: "Penetration testing" },
          { title: "Red teaming", text: "An exercise that shows whether your defences notice and stop a determined attacker.", href: "/services/penetration-testing/red-teaming", linkText: "Red teaming" },
        ]} />
      </Section>

      <Section title="Run your security controls" wide>
        <p className="max-w-3xl">
          We operate these for you. See how they fit together under{" "}
          <PageLink href="/services/managed-infrastructure">managed security infrastructure</PageLink>.
        </p>
        <ServiceCards cards={[
          { mark: "firewall", title: "Managed firewall", text: "Policy changes and firmware handled for you.", href: "/services/managed-infrastructure/managed-firewall", linkText: "Managed firewall" },
          { mark: "waf", title: "Managed WAF", text: "Web application and API protection in front of your sites.", href: "/services/managed-infrastructure/managed-waf", linkText: "Managed WAF" },
          { mark: "email", title: "Email security", text: "Filtering, impersonation detection and removal of bad mail after delivery.", href: "/services/managed-infrastructure/email-security", linkText: "Email security" },
          { mark: "backup", title: "Backup and disaster recovery", text: "Immutable or offsite copies, restores and recovery drills.", href: "/services/managed-infrastructure/backup-disaster-recovery", linkText: "Backup and disaster recovery" },
          { mark: "identity", title: "Identity and access", text: "Accounts, sign-in and permissions kept under control.", href: "/services/managed-infrastructure/identity-access-management", linkText: "Identity and access management" },
          { mark: "sase", title: "SASE and ZTNA", text: "Access to applications granted per user and device.", href: "/services/managed-infrastructure/sase-ztna", linkText: "SASE and ZTNA" },
          { mark: "endpoint", title: "Endpoint management", text: "Devices patched and configured consistently.", href: "/services/managed-infrastructure/endpoint-management", linkText: "Endpoint management" },
        ]} />
      </Section>

      <Section title="Small offices and one-off projects" tone="tint" wide>
        <ServiceCards cards={[
          { title: "Small office security (Protect Micro)", text: "A managed SonicWall firewall, hardware included, plus endpoint protection on five devices.", href: "/services/managed-infrastructure/small-office-security", linkText: "Small office security" },
          { title: "Implementation projects", text: "Deployment of platforms such as Barracuda WAF, email protection and backup, with an optional managed service afterwards.", href: "/services/security-implementation", linkText: "Security implementation" },
        ]} />
      </Section>

      <Section title="How the services connect">
        <p>Falcon alerts feed PurpleSOC, so an attack that moves from a laptop to the network shows as one incident.</p>
        <p>For PurpleSOC customers, findings from exposure reports and tests become detection rules.</p>
      </Section>

      <FaqSection items={[
        {
          question: "What is the difference between SOC and SIEM services?",
          answer: <p>A <PageLink href="/services/managed-soc/what-is-a-soc">SOC</PageLink> is the team and process that investigates and responds. A SIEM is the platform that collects and correlates logs, which we also offer as <PageLink href="/services/managed-soc/siem-as-a-service">SIEM as a service</PageLink>.</p>,
        },
        {
          question: "Can we start with one service and add others?",
          answer: <p>Yes. Services are sold separately, and they connect to PurpleSOC when you add it.</p>,
        },
        {
          question: "Do you work in Arabic?",
          answer: <p>Yes. On managed EDR, for example, findings are checked with your team in Arabic or English.</p>,
        },
      ]} />

      <ExposureCta title="Not sure where to start?" />
    </main>
  );
}
