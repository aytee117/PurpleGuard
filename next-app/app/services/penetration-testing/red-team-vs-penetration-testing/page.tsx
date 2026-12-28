import {
  CompareTable, ExposureCta, FaqSection, GuideByline, PageHero, PageJsonLd, PageLink,
  Section, SourceLink, guideJsonLd, pageMetadata, requirePublic,
} from "@/components/page";

const PATH = "/services/penetration-testing/red-team-vs-penetration-testing";
const HEADLINE = "Red team vs penetration testing";
const DESCRIPTION =
  "A penetration test finds weaknesses in set systems; a red team checks whether you would notice an attack. How to choose and in which order.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Red Team vs Penetration Testing: How to Choose | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: HEADLINE,
  ogSubtitle: "How to choose, and which comes first",
  category: "Guide",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Penetration testing", url: "/services/penetration-testing" },
  { name: "Red team or test", url: PATH },
];

export default function RedTeamVsPtPage() {
  requirePublic(PATH);

  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path: PATH, headline: HEADLINE, description: DESCRIPTION })]} />
      <PageHero crumbs={crumbs} eyebrow="Guide" title={HEADLINE} cta={false} secondary={null}>
        <p>
          A penetration test asks: &quot;Can we break into here?&quot; A red team exercise asks: &quot;Would we be
          able to notice and stop it?&quot; Our default advice: if you have never tested,
          test first.
        </p>
      </PageHero>
      <GuideByline path={PATH} />

      <Section title="The differences side by side" wide>
        <CompareTable
          caption="Penetration test and red team exercise compared"
          head={["", "Penetration test", "Red team exercise"]}
          rows={[
            ["Question it answers", "What can be broken into here?", "Would we notice and stop an attacker?"],
            ["Scope", "Named systems", "An agreed goal"],
            ["Who knows about it", "Usually the IT team", "A small agreed group"],
            ["Techniques", "Finding and exploiting weaknesses in the systems", "Emulating an adversary, which can include phishing and lateral movement"],
            ["What counts as success", "Weaknesses found and proven", "A clear answer on what was detected and stopped"],
            ["What you receive", "Findings with evidence and fixes", "The attack path, what was seen and missed, and fixes"],
            ["What must already be in place", "A defined scope and permission", "Monitoring, a response process and permission"],
          ]}
        />
        <p className="max-w-3xl">
          Sources: the NIST glossary entries for{" "}
          <SourceLink href="https://csrc.nist.gov/glossary/term/penetration_testing">penetration testing</SourceLink>{" "}
          and <SourceLink href="https://csrc.nist.gov/glossary/term/red_team">red team</SourceLink>;{" "}
          <SourceLink href="https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final">NIST SP 800-53</SourceLink>,
          CA-8 and CA-8(2); and{" "}
          <SourceLink href="https://csrc.nist.gov/pubs/sp/800/115/final">NIST SP 800-115</SourceLink>,
          section 2.4.2 on overt and covert testing. The rows also reflect how we run each. For the
          basics of the first column, see{" "}
          <PageLink href="/services/penetration-testing/what-is-penetration-testing">
            what a penetration test involves
          </PageLink>.
        </p>
      </Section>

      <Section title="When a penetration test is the right choice" tone="tint">
        <p>
          Choose a test when you have never tested, because there are likely to be weaknesses to fix, and a
          red team needs only one of them to succeed. Choose it for a new application, where the
          question is whether that system holds. Choose it when a customer or auditor wants evidence
          about named systems, or when your team needs a list of fixes to work through. See our{" "}
          <PageLink href="/services/penetration-testing">penetration testing services</PageLink>.
        </p>
      </Section>

      <Section title="When a red team exercise is the right choice">
        <p>
          Choose a red team when tests are already routine and their findings get fixed, someone
          monitors and responds, and leadership wants to know whether that works under pressure.
          Without monitoring, the likely answer is known in
          advance: little will be noticed. See our{" "}
          <PageLink href="/services/penetration-testing/red-teaming">red teaming services</PageLink>.
        </p>
      </Section>

      <Section title="Which should come first" tone="tint">
        <p>
          We recommend this order: test, fix what the test finds, then check detection with a red
          team. It keeps the exercise from being spent on a
          weakness a test would have shown. This
          is our advice, not a standard.
        </p>
        <p>
          If you want to improve detection rather than be graded on it, consider a{" "}
          <PageLink href="/services/penetration-testing/red-teaming#purple-team-assessment">
            purple team assessment
          </PageLink>, where attackers and the SOC work together and findings become detection rules.
        </p>
      </Section>

      <FaqSection
        title="Common questions"
        items={[
          {
            question: "Is red teaming the same as penetration testing?",
            answer: (
              <p>
                No: one tests systems, the other tests your ability to notice and respond. The terms
                get mixed partly because NIST SP 800-53 lists red team exercises as an enhancement of
                the penetration testing control.
              </p>
            ),
          },
          {
            question: "Is a SOC a red team or a blue team?",
            answer: (
              <p>
                Blue: it defends. See our <PageLink href="/services/managed-soc">managed SOC</PageLink>.
              </p>
            ),
          },
          {
            question: "Can you run both in one year?",
            answer: <p>Yes, one after the other. The scope decides what is realistic.</p>,
          },
        ]}
      />
      <ExposureCta title="Both start from what is visible outside">
        <p>
          The free external exposure report shows what an outsider can see about your organisation.
          Contact us to discuss which exercise fits.
        </p>
      </ExposureCta>
    </main>
  );
}
