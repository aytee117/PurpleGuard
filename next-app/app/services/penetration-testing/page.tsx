import {
  BulletList, CompareTable, ExposureCta, FaqSection, OfficeCards, PageHero, PageJsonLd,
  GuideText, PageLink, Section, SourceLink, StepList, pageMetadata,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";

const PATH = "/services/penetration-testing";
const BASE_PATH = PATH;
const TITLE = "Penetration Testing Services (VAPT) | PurpleGuard";
const DESCRIPTION =
  "Testing of networks, web apps, APIs, Active Directory and cloud. Reports map to OWASP and ISO 27001. UAE, Egypt and KSA. Free exposure report.";

export const metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  ogTitle: "Penetration testing and VAPT services",
  ogSubtitle: "Networks, applications, Active Directory and cloud",
  category: "Penetration testing",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Penetration testing", url: PATH },
];

const H3 = "text-xl font-semibold text-slate-900";

export default function PenetrationTestingPage() {
  const service = {
    ...serviceJsonLd({ name: "Penetration testing", description: DESCRIPTION, url: PATH }),
    alternateName: "PurpleVAPT",
  };

  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[service]} />
      <PageHero
        crumbs={crumbs}
        eyebrow="PurpleVAPT"
        title="Penetration testing and VAPT services"
        secondary={{ href: `${BASE_PATH}/calculator`, label: "Size your scope" }}
      >
        <p>
          PurpleVAPT is the name of our penetration testing services and red teaming, both run by our
          in-house team. We test your networks, web applications, APIs, Active Directory and cloud
          configuration, once or on a recurring basis. You receive a report with evidence, severity
          and fixes. These VAPT services are for organisations in the UAE, Egypt and Saudi Arabia.
        </p>
      </PageHero>

      <Section title="What vulnerability assessment and penetration testing covers">
        <p>
          Vulnerability assessment and penetration testing, or VAPT, is two jobs in one engagement.
          The assessment lists the weaknesses. The test proves which of them can be exploited. In
          PurpleVAPT the assessment runs first and its findings are passed to the test, so testing
          time goes on what matters. The method is automated testing plus expert validation.
        </p>
        <GuideText href={`${BASE_PATH}/what-is-penetration-testing`}><p>
          If the terms are new to you, read{" "}
          <PageLink href={`${BASE_PATH}/what-is-penetration-testing`}>what penetration testing is</PageLink>,{" "}
          <PageLink href={`${BASE_PATH}/what-is-vapt`}>what VAPT means</PageLink> and{" "}
          <PageLink href={`${BASE_PATH}/vulnerability-assessment-vs-penetration-testing`}>
            how a vulnerability assessment differs from a penetration test
          </PageLink>.
        </p></GuideText>
      </Section>

      <Section title="What we test" tone="tint">
        <div>
          <h3 className={H3}>External and internal networks</h3>
          <p className="mt-2">
            External testing covers what is reachable from the internet, such as web servers, mail
            servers, VPN gateways and firewalls. Internal testing covers servers, workstations and
            network devices, and fits when you need to know how far an intruder could go once inside.
          </p>
        </div>
        <div>
          <h3 className={H3}>Web applications and APIs</h3>
          <p className="mt-2">
            You choose automated or manual depth. Automated depth gives broad coverage quickly, with expert validation.
            Manual depth adds authentication and business logic, and suits applications that handle
            customer data or money. Both refer to the OWASP Top 10.
          </p>
        </div>
        <div>
          <h3 className={H3}>Active Directory</h3>
          <p className="mt-2">
            A baseline assessment looks at privilege escalation and attack paths and at
            misconfigurations. A professional assessment adds a credential audit, analysis of access
            control lists and penetration testing of the directory.
          </p>
        </div>
        <div>
          <h3 className={H3}>Cloud and Microsoft 365</h3>
          <p className="mt-2">
            We review configuration and exposed services, including access controls and storage
            settings. It fits when workloads, mail or files have moved out of your own network.
          </p>
        </div>
        <div>
          <h3 className={H3}>Red teaming</h3>
          <p className="mt-2">
            A red team exercise asks whether your people and tools would notice and stop an attacker.
            See our <PageLink href={`${BASE_PATH}/red-teaming`}>red teaming services</PageLink>.
          </p>
        </div>
      </Section>

      <Section id="breach-and-attack-simulation" title="Breach and attack simulation (BAS)">
        <p>
          Breach and attack simulation is the automated, repeated simulation of attack techniques to
          check that your security controls work. It checks whether a technique is blocked, logged
          and alerted on. Scenarios are mapped to MITRE ATT&amp;CK, so results can be compared over
          time.
        </p>
        <p>
          BAS testing is a PurpleVAPT test type, run continuously or at a point in time. Use it
          between penetration tests, or after changing a control, to confirm the control still does
          its job. It does not replace a test: a simulation replays known techniques, while a tester
          looks for the path nobody scripted. For a public example of automated adversary emulation,
          see <SourceLink href="https://caldera.apache.org/">Caldera</SourceLink>, started by MITRE and now in the Apache Incubator.
        </p>
      </Section>

      <Section id="configuration-review" title="Configuration review against CIS Benchmarks" tone="tint">
        <p>
          A configuration review finds weaknesses in security settings, such as systems that are not
          hardened or not set up according to policy (
          <SourceLink href="https://csrc.nist.gov/pubs/sp/800/115/final">NIST SP 800-115</SourceLink>,
          section 3.4). Our CIS Benchmark configuration review compares your systems with the{" "}
          <SourceLink href="https://www.cisecurity.org/cis-benchmarks">CIS Benchmarks</SourceLink> at
          Level 1 or Level 2.
        </p>
        <p>It can cover:</p>
        <BulletList
          items={[
            "Windows and Linux systems",
            "cloud platforms and Microsoft 365",
            "Active Directory and Entra ID",
            "network devices",
          ]}
        />
        <p>
          You get each gap with prioritised remediation guidance. This CIS hardening assessment tells
          you what to change. Applying the changes is a{" "}
          <PageLink href="/services/security-implementation">security implementation project</PageLink>,
          and keeping them applied is{" "}
          <PageLink href="/services/managed-infrastructure/endpoint-management">endpoint management</PageLink>.
        </p>
      </Section>

      <Section title="How a test runs">
        <StepList
          steps={[
            { title: "Scope and authorisation", text: "We agree the assets and limits. You authorise the work in writing. Only approved assets are tested." },
            { title: "Non-destructive validation", text: "We identify and check weaknesses without changing your systems." },
            { title: "Controlled exploitation", text: "This starts only after your explicit approval. Proofs of concept are reversible." },
            { title: "Report", text: "You receive the findings, the evidence and the fixes." },
            { title: "Fix", text: "Your team, or ours under a separate project, closes the gaps." },
            { title: "Retest", text: "One-time engagements include a retest to confirm the fixes hold." },
          ]}
        />
        <p>
          Web testing follows the OWASP Web Security Testing Guide, and external web testing is black
          box: we start without inside knowledge.
        </p>
      </Section>

      <Section title="What the report contains" tone="tint">
        <BulletList
          items={[
            "an executive summary and a risk summary",
            "the scope and the method",
            "findings with evidence, CVSS 3.1 severity and fixes",
            "a mapping of findings to standards",
            "a guide to reading the report, by role",
          ]}
        />
        <CompareTable
          caption="Standards that findings are mapped to"
          head={["Standard", "What the mapping helps with"]}
          rows={[
            ["OWASP Top 10", "Grouping web application risks"],
            ["CWE", "Naming the type of weakness"],
            ["MITRE ATT&CK", "Linking findings to attacker techniques"],
            ["ISO 27001:2022 Annex A", "Relating findings to controls"],
            ["SOC 2", "Preparing audit evidence"],
            ["NIST SP 800-53", "Relating findings to controls"],
            ["PCI DSS", "Preparing evidence for card data environments"],
          ]}
        />
        <p>
          The mapping supports your audit evidence. It does not make anyone compliant. See{" "}
          <PageLink href="/solutions/compliance-audit-readiness">compliance and audit readiness</PageLink>.
        </p>
      </Section>

      <Section title="From findings to detection">
        <p>
          We test what we monitor. If you also use PurpleSOC, our{" "}
          <PageLink href="/services/managed-soc">managed SOC</PageLink>, what VAPT finds becomes
          detection rules there. In PurpleSOC packages, Detect includes an annual external
          VAPT and Sentinel includes external and internal testing.
        </p>
      </Section>

      <Section title="What decides the scope and cost" tone="tint">
        <p>
          The main factors are how many systems and applications are in scope, how deep
          the testing goes, whether Active Directory and separate sites are included, and whether it
          is a one-time or annual service. We quote in writing after scoping. Read{" "}
          <PageLink href={`${BASE_PATH}/vapt-cost`}>what the cost of a VAPT depends on</PageLink>, or
          use the <PageLink href={`${BASE_PATH}/calculator`}>scope calculator</PageLink>.
        </p>
      </Section>

      <Section title="Penetration testing in the UAE, Egypt and Saudi Arabia" wide>
        <p>
          Our Dubai office serves the UAE, and our Cairo office serves Egypt. Our article on{" "}
          <PageLink href="/blog/penetration-testing-egypt">what to test first in Egypt</PageLink> uses
          local incident figures. We have no office in Saudi Arabia: testing there is delivered
          remotely, and we agree remote access for any internal test during scoping.
        </p>
        <p>
          More about us in the <PageLink href="/locations/uae">UAE</PageLink>,{" "}
          <PageLink href="/locations/egypt">Egypt</PageLink> and{" "}
          <PageLink href="/locations/saudi-arabia">Saudi Arabia</PageLink>.
        </p>
        <OfficeCards />
      </Section>

      <FaqSection
        title="Questions about penetration testing services"
        items={[
          { question: "Who carries out the test?", answer: <p>Our in-house team.</p> },
          {
            question: "How long does a VAPT engagement take?",
            answer: <p>It depends on the scope. Dates are agreed in the proposal.</p>,
          },
          {
            question: "Will testing disrupt our systems?",
            answer: (
              <p>
                Testing live systems carries some risk. To limit it, exploitation starts only after
                your explicit approval and proofs of concept are reversible. Tell us about fragile
                systems and busy periods when we agree the scope.
              </p>
            ),
          },
          {
            question: "Is VAPT better than a SOC?",
            answer: (
              <p>
                They do different jobs. VAPT finds gaps at a point in time. A{" "}
                <PageLink href="/services/managed-soc">managed SOC</PageLink> watches for attacks all
                the time. Each is more useful with the other.
              </p>
            ),
          },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
