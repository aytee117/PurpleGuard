import {
  BulletList, ExposureCta, FaqSection, GuideByline, PageHero, PageJsonLd, PageLink,
  Section, SourceLink, guideJsonLd, pageMetadata, requirePublic,
} from "@/components/page";

const PATH = "/services/penetration-testing/what-is-vapt";
const HEADLINE = "What is VAPT?";
const DESCRIPTION =
  "Vulnerability assessment and penetration testing: what the letters mean, what each half does and what a VAPT engagement includes.";

export const metadata = pageMetadata({
  path: PATH,
  title: "What Is VAPT? Meaning and What It Covers | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: HEADLINE,
  ogSubtitle: "Meaning and what it covers",
  category: "Guide",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Penetration testing", url: "/services/penetration-testing" },
  { name: "What is VAPT", url: PATH },
];

export default function WhatIsVaptPage() {
  requirePublic(PATH);

  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path: PATH, headline: HEADLINE, description: DESCRIPTION })]} />
      <PageHero crumbs={crumbs} eyebrow="Guide" title={HEADLINE} cta={false} secondary={null}>
        <p>
          VAPT, short for vulnerability assessment and penetration testing, is a security engagement
          that combines the two. They are bought together because one finds weaknesses widely and the
          other shows which of them matter.
        </p>
      </PageHero>
      <GuideByline path={PATH} />

      <Section title="VAPT full form">
        <p>
          VAPT stands for <strong>Vulnerability Assessment</strong> and{" "}
          <strong>Penetration Testing</strong>.
        </p>
      </Section>

      <Section title="VAPT meaning in practice" tone="tint">
        <p>
          The assessment examines systems to identify security deficiencies and lists them (
          <SourceLink href="https://csrc.nist.gov/glossary/term/vulnerability_assessment">
            NIST glossary, vulnerability assessment
          </SourceLink>). The test then exploits weaknesses to confirm they exist and to show what
          they lead to (
          <SourceLink href="https://csrc.nist.gov/pubs/sp/800/115/final">NIST SP 800-115</SourceLink>,
          section 5.2.1). NIST defines each part, not the pair: &quot;VAPT&quot; is an industry term.
          So the VAPT meaning in a given quote depends on what the provider puts in it. For the
          second half on its own, see{" "}
          <PageLink href="/services/penetration-testing/what-is-penetration-testing">
            what penetration testing is
          </PageLink>.
        </p>
      </Section>

      <Section title="What a VAPT engagement covers">
        <p>In a quote you are likely to see some of these:</p>
        <BulletList
          items={[
            "external networks: systems reachable from the internet",
            "internal networks: servers, workstations and devices",
            "web applications and APIs",
            "Active Directory",
            "cloud configuration",
          ]}
        />
        <p>
          There is no official number of VAPT types. Providers group them by what is being tested. The
          detail of each is on our{" "}
          <PageLink href="/services/penetration-testing">VAPT services</PageLink> page.
        </p>
      </Section>

      <Section title="How the two halves work together" tone="tint">
        <p>
          In PurpleVAPT the assessment runs first, and its confirmed findings go to the test. One
          engagement gives you a vulnerability report and a technical penetration testing report. You
          then fix, and a one-time engagement includes a retest. Our annual service includes multiple tests
          throughout the year, with retesting included after your fixes are applied.
        </p>
      </Section>

      <Section title="When you will be asked for a VAPT">
        <BulletList
          items={[
            "a customer sends a security questionnaire",
            "an audit is coming and you need evidence of testing",
            "a new application is about to face the internet",
          ]}
        />
        <p>
          PurpleVAPT reports map findings to ISO 27001:2022, SOC 2 and PCI DSS, which can support{" "}
          <PageLink href="/solutions/compliance-audit-readiness">compliance and audit readiness</PageLink>.
        </p>
      </Section>

      <FaqSection
        title="Common questions"
        items={[
          {
            question: "Is VAPT the same as a penetration test?",
            answer: (
              <p>
                No, it includes one. See{" "}
                <PageLink href="/services/penetration-testing/vulnerability-assessment-vs-penetration-testing">
                  how the two halves differ
                </PageLink>.
              </p>
            ),
          },
          {
            question: "Does a VAPT replace a SOC?",
            answer: (
              <p>
                No. A VAPT looks for gaps on the days it runs; a{" "}
                <PageLink href="/services/managed-soc">security operations centre</PageLink> watches for
                attacks around the clock. If you use both services, VAPT findings become detection rules.
              </p>
            ),
          },
          {
            question: "Who does the testing at PurpleGuard?",
            answer: <p>Our own in-house team.</p>,
          },
        ]}
      />
      <ExposureCta title="Take a first look at what is exposed">
        <p>
          The free external exposure report shows what can be seen from the internet, with no
          commitment. It is not a VAPT.
        </p>
      </ExposureCta>
    </main>
  );
}
