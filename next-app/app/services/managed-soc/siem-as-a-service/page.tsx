import {
  BulletList, CompareTable, ExposureCta, FaqSection, PageHero, PageJsonLd,
  PageLink, Section, SourceLink, pageMetadata, GuideText,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";
import { InlineCta, crumbsFor } from "../_components";

const PATH = "/services/managed-soc/siem-as-a-service";
const DESCRIPTION =
  "Your logs collected, kept and correlated on an Open XDR platform that PurpleGuard runs: 30 days searchable plus a 1-year archive.";
const NIST_SIEM = "https://csrc.nist.gov/glossary/term/security_information_and_event_management_tool";

export const metadata = pageMetadata({
  path: PATH,
  title: "SIEM as a Service, Run and Monitored for You | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "SIEM as a service",
  ogSubtitle: "An Open XDR platform that we run for you",
  category: "PurpleSOC",
});

export default function SiemAsAServicePage() {
  const crumbs = crumbsFor("SIEM as a service", "siem-as-a-service");
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[serviceJsonLd({ name: "SIEM as a service", description: DESCRIPTION, url: PATH, category: "SIEM as a service" })]}
      />
      <PageHero crumbs={crumbs} eyebrow="Managed SIEM platform" title="SIEM as a service">
        <p>
          SIEM as a service means you get the outcome of a SIEM without running one. PurpleSOC collects and correlates
          your logs on an Open XDR platform, and our analysts work from it. This is the same service as our managed
          SOC, seen from the question &ldquo;we need a SIEM&rdquo;. It is not an extra package.
        </p>
        <p>
          NIST describes a <a className="underline underline-offset-4" href={NIST_SIEM} target="_blank" rel="noopener noreferrer">SIEM tool</a>{" "}
          (SP 800-128) as gathering security data from system components and presenting it as actionable information
          through a single interface.
        </p>
      </PageHero>

      <Section title="What to expect from a SIEM solution you do not have to run">
        <p>Buying a SIEM solution also buys work. With us, that work moves to PurpleGuard:</p>
        <BulletList
          items={[
            "running the platform",
            "deploying the collector and connecting your key sources first",
            "building and maintaining detection content",
            "baselining noisy rules and testing playbooks before go-live",
            "watching source health, and reporting it each month",
          ]}
        />
        <p>Platform availability is 99.5%.</p>
      </Section>

      <Section title="Which logs are collected" tone="tint" wide>
        <CompareTable
          caption="Log sources and what is read from each"
          head={["Source", "What is read"]}
          rows={[
            ["Firewalls", "Security events, denied traffic, VPN activity, administrator changes"],
            ["Identity directory, such as Active Directory or Entra ID", "Sign-ins, privilege changes, account abuse"],
            ["Windows and Linux servers", "Server security events"],
            ["Cloud email and office suite, such as Microsoft 365", "Audit logs, email-security alerts"],
            ["Endpoints", "EDR detections, including those from PurpleSOC Endpoint"],
          ]}
        />
        <p className="max-w-3xl">
          CISA and partners cover which sources to send first in{" "}
          <SourceLink href="https://www.cisa.gov/resources-tools/resources/guidance-siem-and-soar-implementation">
            Guidance for SIEM and SOAR Implementation
          </SourceLink>{" "}
          (27 May 2025), which includes priority logs for SIEM ingestion.
        </p>
      </Section>

      <Section title="How long logs are kept">
        <p>
          Every package keeps 30 days of searchable logs and a 1-year archive. A longer archive is available as an
          add-on.
        </p>
        <p>
          For comparison, CISA and partner agencies recommend keeping the most important logs for at least six months
          (<SourceLink href="https://www.cisa.gov/news-events/cybersecurity-advisories/aa22-131a">advisory AA22-131A</SourceLink>).
          Your regulator may set its own period, so check it against your obligations.
        </p>
        <InlineCta secondary={{ href: "/services/managed-soc/questionnaire", label: "SOC readiness questionnaire" }} />
      </Section>

      <Section title="From logs to alerts" tone="tint">
        <p>
          Raw logs are correlated 24/7 and enriched with threat intelligence. A critical event raises an automated
          alert within 15 minutes. The Detect and Sentinel packages add behaviour and identity analytics.
        </p>
        <p>
          What a person then does, and in which hours, depends on the package:{" "}
          <PageLink href="/services/managed-soc#packages">see the PurpleSOC packages</PageLink>.
        </p>
      </Section>

      <Section title="Who hosts and who operates it">
        <p>There are three ways to divide the work:</p>
        <BulletList
          items={[
            <><strong>Fully managed:</strong> PurpleGuard operates the platform.</>,
            <><strong>Co-managed:</strong> the work is shared between your team and ours, agreed at scoping.</>,
            <><strong>Self-managed:</strong> PurpleGuard deploys the platform and your team operates it.</>,
          ]}
        />
        <p>
          For customers in the UAE and Saudi Arabia the platform is cloud-hosted. For organisations in Egypt it is
          hosted at eFinance, so data stays in Egypt. <GuideText href="/services/managed-soc/what-is-soc-as-a-service">To compare this with the wider delivery model, read about{" "}
          <PageLink href="/services/managed-soc/what-is-soc-as-a-service">SOC as a service</PageLink>.{" "}</GuideText>For audit
          evidence, see <PageLink href="/solutions/compliance-audit-readiness">compliance and audit readiness</PageLink>.
        </p>
      </Section>

      <FaqSection
        items={[
          {
            question: "What is the difference between SOC and SIEM?",
            answer: (
              <p>
                In short, the SIEM is the tool and the SOC is the team that uses it. The SIEM gathers and presents the data. The SOC is the
                people and process that monitor, detect, analyse and respond (NIST SP 800-128 glossary and{" "}
                <SourceLink href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf">
                  NIST SP 800-53 Rev. 5, IR-4(14)
                </SourceLink>).
              </p>
            ),
          },
          {
            question: "Is Open XDR the same as a SIEM?",
            answer: <p>In PurpleSOC it does the job you would give a SIEM, collecting your logs, and it also correlates detections across endpoint, identity and network.</p>,
          },
          {
            question: "Can you connect our current firewall?",
            answer: <p>Firewalls are a standard log source. We confirm your make and model at scoping.</p>,
          },
          {
            question: "Which platform do you use?",
            answer: <p>An Open XDR platform operated by PurpleGuard.</p>,
          },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
