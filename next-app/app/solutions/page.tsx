import {
  CompareTable, ExposureCta, FaqSection, PageHero, PageJsonLd, PageLink, Section, pageMetadata,
} from "@/components/page";
import { collectionPageJsonLd } from "@/lib/json-ld";

const path = "/solutions";
const description =
  "Start from your problem: ransomware, audit evidence, cloud security or unknown exposure. Find the service that fits, or get a free exposure report.";

export const metadata = pageMetadata({
  path,
  title: "Cybersecurity Solutions by Problem | PurpleGuard",
  description,
  ogTitle: "Cybersecurity solutions",
  ogSubtitle: "Start from the problem you have",
  category: "Solutions",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Solutions", url: path },
];

const problems = [
  { problem: "Ransomware could stop our business", helps: "Prevention, detection and recovery, planned together", href: "/solutions/ransomware-defense", name: "Ransomware protection" },
  { problem: "An auditor or regulator wants evidence", helps: "Monitoring records and mapped test reports", href: "/solutions/compliance-audit-readiness", name: "Compliance and audit readiness" },
  { problem: "Our work runs on Microsoft 365 and cloud apps", helps: "Protection for email, sign-ins, data and logs", href: "/solutions/cloud-saas-security", name: "Cloud and SaaS security" },
  { problem: "Nobody watches our alerts at night", helps: "A security operations centre run as a monthly service", href: "/services/managed-soc", name: "Managed SOC" },
  { problem: "Staff passwords may be for sale", helps: "Watching leaks, the dark web and Telegram", href: "/services/digital-risk-protection/dark-web-monitoring", name: "Dark web monitoring" },
  { problem: "Fake sites or profiles use our name", helps: "Finding impersonation and requesting takedowns", href: "/services/digital-risk-protection/brand-protection", name: "Brand protection" },
  { problem: "We don’t know what we expose to the internet", helps: "Monitoring of internet-facing assets", href: "/services/digital-risk-protection/attack-surface-management", name: "Attack surface management" },
  { problem: "We need to know if someone could break in", helps: "Authorised testing by our in-house team", href: "/services/penetration-testing", name: "Penetration testing" },
  { problem: "Remote staff still use an old VPN", helps: "Managed secure remote access", href: "/services/managed-infrastructure/sase-ztna", name: "Managed SASE and ZTNA" },
  { problem: "We are a small office with no security team", helps: "A managed firewall and endpoint protection in one bundle", href: "/services/managed-infrastructure/small-office-security", name: "Small office security" },
];

const h3 = "text-xl font-semibold text-slate-900";

export default function SolutionsPage() {
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[
          collectionPageJsonLd({
            name: "Cybersecurity solutions",
            description,
            url: path,
            items: problems.map((p) => ({ name: p.name, url: p.href })),
          }),
        ]}
      />
      <PageHero crumbs={crumbs} eyebrow="Solutions" title="Cybersecurity solutions for the problem you have">
        <p>
          These cybersecurity solutions are sorted by problem, not by product. Find the sentence that sounds like you and
          follow the link beside it. If none does, the free report is a good place to begin.
        </p>
      </PageHero>

      <Section id="problems" title="What problem do you need to solve?" wide>
        <CompareTable
          caption="Problems, what helps and where to read more"
          head={["Your problem", "What helps", "Where to go"]}
          rows={problems.map((p) => [p.problem, p.helps, <PageLink key={p.href} href={p.href}>{p.name}</PageLink>])}
        />
      </Section>

      <Section id="combined" title="Three problems that need more than one service" tone="tint">
        <p>Most problems point to one service. These three combine several, so each has its own page.</p>
        <h3 className={h3}>Ransomware</h3>
        <p>
          No single control covers it. Email, identity and patching reduce the ways in, detection shortens the time an
          intruder goes unnoticed, and backups decide how you recover. Read about{" "}
          <PageLink href="/solutions/ransomware-defense">ransomware protection and recovery</PageLink>.
        </p>
        <h3 className={h3}>Compliance and audits</h3>
        <p>
          An auditor may ask for logs, incident records and test results, which come from monitoring and testing together.
          See <PageLink href="/solutions/compliance-audit-readiness">compliance and audit readiness</PageLink>.
        </p>
        <h3 className={h3}>Cloud and SaaS</h3>
        <p>
          Work in Microsoft 365 depends on email filtering, sign-in control, backup and someone reading the logs. See{" "}
          <PageLink href="/solutions/cloud-saas-security">cloud and SaaS security</PageLink>.
        </p>
      </Section>

      <Section id="not-sure" title="Not sure which one it is?">
        <p>
          Ask for the free external exposure report. It checks for leaked credentials, look-alike domains, exposed
          systems and weak settings, using only your domain name. We then recommend where to start.
        </p>
        <p>
          <PageLink href="/free-exposure-report">See what the free external exposure report covers</PageLink>.
        </p>
      </Section>

      <FaqSection
        items={[
          {
            question: "What are cybersecurity solutions?",
            answer: <p>Services and tools combined to solve a defined security problem.</p>,
          },
          {
            question: "What is the difference between your solutions and your services?",
            answer: (
              <p>
                A solution starts from a problem and may combine services. A service is a single offer. Browse{" "}
                <PageLink href="/services">all cybersecurity services</PageLink>.
              </p>
            ),
          },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
