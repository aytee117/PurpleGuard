import {
  BulletList, ExposureCta, FaqSection, PageHero, PageJsonLd, PageLink, Section, SourceLink, StepList, pageMetadata,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";

const path = "/solutions/ransomware-defense";
const description =
  "Reduce the ways in, detect early, contain and recover from backups. How our services work together against ransomware.";

export const metadata = pageMetadata({
  path,
  title: "Ransomware Protection Services and Recovery | PurpleGuard",
  description,
  ogTitle: "Ransomware protection services",
  ogSubtitle: "Prevent, detect and recover",
  category: "Solutions",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Solutions", url: "/solutions" },
  { name: "Ransomware defense", url: path },
];

const CISA = "https://www.cisa.gov/stopransomware/ransomware-guide";
const h3 = "text-xl font-semibold text-slate-900";
const tel = "inline-flex min-h-11 items-center font-medium text-[#6633cc] underline underline-offset-4";
const attack = (id: string) => (
  <SourceLink href={`https://attack.mitre.org/techniques/${id.replace(".", "/")}/`}>{id}</SourceLink>
);

export default function RansomwareDefensePage() {
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[serviceJsonLd({ name: "Ransomware protection", description, url: path, category: "Ransomware protection" })]}
      />
      <PageHero crumbs={crumbs} eyebrow="Ransomware" title="Ransomware protection services">
        <p>
          Our ransomware protection services combine controls that reduce the ways in, detection that spots an intruder,
          containment and backups for recovery. Nobody can promise that you will not be hit. What you can do is make an attack
          harder to start and easier to survive.
        </p>
        <p>
          Our dark web monitoring counted 50 Egyptian organisations posted on ransomware and leak sites from January to
          November 2026. More context is in the <PageLink href="/reports/egypt-threat-report-2026">Egypt 2026 threat report</PageLink>.
        </p>
      </PageHero>

      <Section id="how-it-unfolds" title="How a ransomware attack unfolds">
        <p>
          The <SourceLink href={CISA}>CISA #StopRansomware Guide</SourceLink> describes ransomware as malware that encrypts files
          so that they and the systems relying on them cannot be used, often with data theft and a threat to publish it.
        </p>
        <StepList
          steps={[
            { title: "A way in", text: <p>Weaknesses in internet-facing systems, compromised credentials or phishing. A stolen login works like any valid account (MITRE ATT&amp;CK {attack("T1078")}).</p> },
            { title: "Spread", text: <p>The intruder moves to more systems and accounts.</p> },
            { title: "Data theft", text: <p>Copies of data are taken, to be used as pressure.</p> },
            { title: "Encryption", text: <p>Data is encrypted ({attack("T1486")}), and recovery features may be disabled first ({attack("T1490")}).</p> },
            { title: "Extortion", text: <p>A demand for payment, often with a threat to publish.</p> },
          ]}
        />
      </Section>

      <Section id="reduce" title="Ransomware protection: reduce the ways in" tone="tint">
        <p>Before an attack, ransomware protection is mostly about closing the routes in.</p>
        <h3 className={h3}>Email</h3>
        <p>
          Phishing is one route in. A gateway and impersonation detection filter hostile messages. See{" "}
          <PageLink href="/services/managed-infrastructure/email-security">email security</PageLink>.
        </p>
        <h3 className={h3}>Sign-ins</h3>
        <p>
          Multi-factor sign-in and conditional access make a stolen password less useful. See{" "}
          <PageLink href="/services/managed-infrastructure/identity-access-management">identity and access management</PageLink>.
        </p>
        <h3 className={h3}>Exposed systems</h3>
        <p>
          Know what is reachable from outside with{" "}
          <PageLink href="/services/digital-risk-protection/attack-surface-management">attack surface management</PageLink>, and
          test whether it can be broken into with <PageLink href="/services/penetration-testing">penetration testing</PageLink>.
        </p>
        <h3 className={h3}>Leaked passwords</h3>
        <p>
          Reset them when they surface. Our{" "}
          <PageLink href="/services/digital-risk-protection/dark-web-monitoring">dark web monitoring service</PageLink> watches
          for them.
        </p>
        <h3 className={h3}>Patching</h3>
        <p>
          Unpatched software gives attackers a way in. See{" "}
          <PageLink href="/services/managed-infrastructure/endpoint-management">endpoint management</PageLink>.
        </p>
      </Section>

      <Section id="detect" title="Ransomware defense: detect and contain early">
        <p>
          The second layer of ransomware defense is about who notices and who acts.{" "}
          <PageLink href="/services/managed-soc/managed-edr">Managed EDR on CrowdStrike Falcon</PageLink> is run by PurpleGuard
          analysts and backed by a global 24/7 MDR team. It can contain a threat by isolating the device. On critical servers,
          you approve the action first.
        </p>
        <p>
          Our <PageLink href="/services/managed-soc">managed SOC</PageLink> correlates logs from firewalls, identity, servers,
          Microsoft 365 and endpoints, so that separate signals show as one incident. How we respond depends on the package:
        </p>
        <BulletList
          items={[
            "Comply: guidance on what to do",
            "Detect: response after you approve it",
            "Sentinel: pre-authorised response, with incident-response hours included",
          ]}
        />
        <p>
          Compare the <PageLink href="/services/managed-soc#packages">SOC packages</PageLink>.
        </p>
      </Section>

      <Section id="recover" title="Recover: backups that survive the attack" tone="tint">
        <p>
          A backup helps only if the attacker cannot reach it and you know it restores. The{" "}
          <SourceLink href={CISA}>CISA guide</SourceLink> calls for offline, encrypted backups that are tested regularly.
        </p>
        <p>
          Our <PageLink href="/services/managed-infrastructure/backup-disaster-recovery">backup and disaster recovery</PageLink>{" "}
          work covers 3-2-1 backup with immutable and offsite copies, bare-metal restore and recovery drills. In a workshop we
          agree with you the targets for how quickly systems return (RTO) and how much recent data you can afford to lose (RPO).
        </p>
      </Section>

      <Section id="if-hit" title="What to do if you are hit">
        <StepList
          steps={[
            { title: "Identify and isolate", text: <p>Find the affected systems and disconnect them.</p> },
            { title: "Coordinate on a separate channel", text: <p>Use the phone, as the attacker may be reading your email.</p> },
            { title: "Restore by priority", text: <p>Rebuild from offline backups, most critical services first.</p> },
          ]}
        />
        <p>
          These steps follow the <SourceLink href={CISA}>CISA response checklist</SourceLink>. Expect recovery to take time: the
          UK National Cyber Security Centre says that where recovery is possible,{" "}
          <SourceLink href="https://www.ncsc.gov.uk/guidance/mitigating-malware-and-ransomware-attacks">it can take several weeks</SourceLink>.
        </p>
        <p>
          To contact us: Dubai <a href="tel:+971585159666" className={tel}>+971 58 515 9666</a>, Cairo{" "}
          <a href="tel:+201012290303" className={tel}>+20 101 229 0303</a>.
        </p>
      </Section>

      <FaqSection
        items={[
          {
            question: "What is ransomware protection?",
            answer: <p>The controls, monitoring and backups that lower the chance of an attack and limit the damage if one happens.</p>,
          },
          {
            question: "Can you guarantee we won’t be hit?",
            answer: <p>No.</p>,
          },
          {
            question: "Who do we contact during an attack?",
            answer: <p>Your security provider or SOC, the responsible authorities in your country and your insurer.</p>,
          },
          {
            question: "Should we pay?",
            answer: (
              <p>
                The UK National Cyber Security Centre{" "}
                <SourceLink href="https://www.ncsc.gov.uk/ransomware/home">does not encourage, endorse or condone paying</SourceLink>,
                and notes that paying gives no guarantee of getting access back.
              </p>
            ),
          },
          {
            question: "Is antivirus enough?",
            answer: (
              <p>
                Not on its own: signature-based tools can miss new attacks. That is the case for{" "}
                <PageLink href="/services/managed-soc/managed-edr">managed EDR</PageLink>.
              </p>
            ),
          },
        ]}
      />
      <ExposureCta title="Find the open doors first">
        <p>
          The free external exposure report needs only a domain name. It shows leaked and stolen logins, exposed systems and
          possible known vulnerabilities, rated by severity, with steps to fix them. We go through it in a 30-minute meeting
          and recommend a plan, with no commitment.
        </p>
      </ExposureCta>
    </main>
  );
}
