import {
  BulletList, CompareTable, ExposureCta, FaqSection, PageHero, PageJsonLd, PageLink, Section, SourceLink, pageMetadata,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";

const path = "/services/digital-risk-protection/attack-surface-management";
const description =
  "We monitor your internet-facing assets and assess your attack surface twice a year, with analyst triage and nothing to install.";

export const metadata = pageMetadata({
  path,
  title: "Attack Surface Management Services | PurpleGuard",
  description,
  ogTitle: "Attack surface management services",
  ogSubtitle: "PurpleSentry Protect",
  category: "PurpleSentry",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Digital risk protection", url: "/services/digital-risk-protection" },
  { name: "Attack surface management", url: path },
];

const h3 = "text-xl font-semibold text-slate-900";

export default function AttackSurfaceManagementPage() {
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[serviceJsonLd({ name: "Attack surface management", description, url: path, category: "Attack surface management" })]}
      />
      <PageHero crumbs={crumbs} eyebrow="Sentry Protect" title="Attack surface management services: PurpleSentry Protect">
        <p>
          Our attack surface management services watch the systems you expose to the internet and tell you where they are
          weak. They are for organisations with many sites, portals or cloud services. You get analyst-triaged alerts, two
          assessments a year and reporting for leadership.
        </p>
      </PageHero>

      <Section id="what-is-asm" title="What is attack surface management?">
        <p>
          NIST defines an <SourceLink href="https://csrc.nist.gov/glossary/term/attack_surface">attack surface</SourceLink> as
          the set of points on the boundary of a system where an attacker can try to enter, cause an effect, or extract data.
          Attack surface management is the work of finding those points, watching them and reducing the weaknesses in them.
        </p>
        <h3 className={h3}>External attack surface management (EASM)</h3>
        <p>
          The UK National Cyber Security Centre’s{" "}
          <SourceLink href="https://www.ncsc.gov.uk/guidance/external-attack-surface-management-buyers-guide">EASM buyer’s guide</SourceLink>{" "}
          describes external attack surface management as a subset of attack surface management: EASM covers the assets that
          can be reached from the internet. The rest, such as internal systems, is outside it.
        </p>
      </Section>

      <Section id="what-is-covered" title="What Sentry Protect covers" tone="tint">
        <BulletList
          items={[
            "Monitoring of your internet-facing assets",
            "An attack-surface assessment twice a year",
            <>
              Everything in Watch and Brand, including{" "}
              <PageLink href="/services/digital-risk-protection/dark-web-monitoring">dark web monitoring</PageLink> and{" "}
              <PageLink href="/services/digital-risk-protection/brand-protection">brand protection</PageLink>
            </>,
            "Analyst-triaged alerts with next steps",
            "Executive reporting",
          ]}
        />
        <p>There are no agents and no installation, and the service is live within days.</p>
        <p>
          Sentry Protect is our external monitoring plan. It is not{" "}
          <PageLink href="/services/managed-infrastructure/small-office-security">Protect Micro</PageLink>, the firewall and
          endpoint bundle for small offices. All three plans are compared under{" "}
          <PageLink href="/services/digital-risk-protection">PurpleSentry plans</PageLink>.
        </p>
      </Section>

      <Section id="which-one" title="Exposure report, attack surface management or penetration test?" wide>
        <CompareTable
          caption="How the free exposure report, Sentry Protect and penetration testing differ"
          head={["Option", "Question it answers", "Frequency", "Method", "Output", "Page"]}
          rows={[
            [
              "Free External Exposure Report",
              "What can an attacker see today?",
              "One-off",
              "An outside view from your domain name",
              "A score, findings by severity and fixes, shown in a 30-minute meeting",
              <PageLink key="report" href="/free-exposure-report">Free external exposure report</PageLink>,
            ],
            [
              "Sentry Protect",
              "What are we exposing over time?",
              "Ongoing monitoring, with two assessments a year",
              "Finds and alerts; it does not exploit",
              "Triaged alerts and executive reporting",
              "This page",
            ],
            [
              "Penetration test (PurpleVAPT)",
              "Can a weakness actually be used against us?",
              "A scoped engagement",
              "Our in-house team, with your authorisation, tries to exploit weaknesses using benign, reversible proofs of concept",
              "A report with evidence and fixes",
              <PageLink key="pentest" href="/services/penetration-testing">Penetration testing</PageLink>,
            ],
          ]}
        />
      </Section>

      <Section id="finding-to-fix" title="From finding to fix" tone="tint">
        <p>
          An alert starts the work. Your team fixes the weakness, or we do where PurpleGuard already runs the control
          concerned. Monitoring alone does not repair anything.
        </p>
        <p>
          Two things can follow. Penetration testing can check whether a weakness is exploitable. Findings can also become
          detection rules in our <PageLink href="/services/managed-soc">managed SOC</PageLink>, PurpleSOC.
        </p>
      </Section>

      <Section id="who-it-fits" title="Who Sentry Protect fits">
        <p>
          It suits groups with subsidiaries, hospitals with patient portals, payment companies, and organisations with many
          sites, portals or cloud services. If you run one website and little else, start with the free report.
        </p>
      </Section>

      <FaqSection
        items={[
          {
            question: "What does attack surface management do?",
            answer: <p>It shows you what you expose to the internet and which parts need attention first.</p>,
          },
          {
            question: "Can you find systems we forgot about?",
            answer: <p>The assessment looks from the outside at what is exposed within your scope. We do not promise to find everything.</p>,
          },
          {
            question: "Do you need access to our network?",
            answer: <p>No. There are no agents and nothing to install.</p>,
          },
          {
            question: "Does it replace a penetration test?",
            answer: <p>No. Monitoring finds and alerts; a test tries to exploit. The <a href="#which-one" className="font-medium text-[#6633cc] underline underline-offset-4">comparison table</a> sets them side by side.</p>,
          },
        ]}
      />
      <ExposureCta title="See your attack surface from outside">
        <p>
          The free external exposure report needs only a domain name. It lists the subdomains, open ports, admin pages and
          visible software versions we find, with possible known vulnerabilities and how to fix each finding. We go through it
          in a 30-minute meeting and recommend a plan, with no commitment.
        </p>
      </ExposureCta>
    </main>
  );
}
