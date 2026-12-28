import Link from "next/link";
import { isPublic } from "@/lib/site-routes";
import {
  BulletList, CTA_HREF, CTA_LABEL, ExposureCta, FaqSection, GuideByline, PageHero,
  PageJsonLd, PageLink, Section, SourceLink, Timeline, guideJsonLd, pageMetadata,
  primaryButton, requirePublic,
} from "@/components/page";

const PATH = "/services/penetration-testing/what-is-penetration-testing";
const HEADLINE = "What is penetration testing?";
const DESCRIPTION =
  "Penetration testing is authorised testing that mimics real attacks on your systems. The four stages, the types and what a test cannot tell you.";

export const metadata = pageMetadata({
  path: PATH,
  title: "What Is Penetration Testing? Stages and Types | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: HEADLINE,
  ogSubtitle: "Stages, types and limits",
  category: "Guide",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Penetration testing", url: "/services/penetration-testing" },
  { name: "What is penetration testing", url: PATH },
];

const RED_TEAM_GUIDE = "/services/penetration-testing/red-team-vs-penetration-testing";
const NIST_115 = "https://csrc.nist.gov/pubs/sp/800/115/final";

export default function WhatIsPenetrationTestingPage() {
  requirePublic(PATH);

  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path: PATH, headline: HEADLINE, description: DESCRIPTION })]} />
      <PageHero crumbs={crumbs} eyebrow="Guide" title={HEADLINE} cta={false} secondary={null}>
        <p>
          A penetration test is a type of security testing that proves which vulnerabilities in your technology stack an
          unauthorised attacker could exploit. Penetration testers are &ldquo;authorised attackers&rdquo;: a person or an
          organisation gives them permission to act as an adversary and prove they can find ways around the protection
          tools, using exploitable vulnerabilities in software, security solutions or code.
        </p>
        <p>
          Organisations do it to see what attackers can see before they fall victim to an attack, so that they can close
          those gaps first.
        </p>
      </PageHero>
      <GuideByline path={PATH} />

      <Section title="What is a penetration test?">
        <p>
          A penetration test is an engagement that you request from a penetration testing provider or an MSSP. Your
          organisation and the provider agree on a set of ground rules, stating exactly what the tester may and may not do
          during the test.
        </p>
        <p>
          The test must be delivered within those rules, following an agreed framework and time window, and the provider
          must present a report at the end.
        </p>
      </Section>

      <Section title="The stages of penetration testing" tone="tint" wide>
        <p className="max-w-3xl">
          <SourceLink href={NIST_115}>NIST SP 800-115</SourceLink> divides the work into four stages
          of penetration testing: planning, discovery, attack and reporting (section 5.2.1).
        </p>
        <Timeline
          steps={[
            { title: "Planning", text: "Rules are set, management approval is documented and goals are agreed. No testing happens yet. You provide the scope and the written permission." },
            { title: "Discovery", text: "Testers gather information, identify open ports and services, and look for weaknesses in what they find. You make sure your contacts are reachable." },
            { title: "Attack", text: "Testers try to exploit the weaknesses to confirm they are real, and to see what access they give. You approve any agreed checkpoints." },
            { title: "Reporting", text: "Findings, evidence and fixes are written up. You receive the report and plan the remediation." },
          ]}
        />
        <p className="max-w-3xl">
          The stages are not a straight line. What testers gain during an attack sends them back to
          discovery, and the two repeat. Some models describe five or seven stages; they split the same
          work into more steps.
        </p>
      </Section>

      <Section title="Types of penetration test">
        <p>By position:</p>
        <BulletList
          items={[
            "External: from outside your network, against what the internet can reach.",
            "Internal: from inside, to see what someone with a foothold could do.",
          ]}
        />
        <p>By target:</p>
        <BulletList
          items={[
            "Network: can hosts and services be broken into or moved between?",
            <>
              Web application and API: can the application be made to expose data or act for the
              wrong user? The{" "}
              <SourceLink href="https://owasp.org/www-project-web-security-testing-guide/">
                OWASP Web Security Testing Guide
              </SourceLink>{" "}
              is the public reference.
            </>,
            "Active Directory: can an ordinary account reach administrator rights?",
            "Cloud: do configuration and exposed services let someone in?",
          ]}
        />
        <p>
          You will also hear black, grey and white box. These describe how much the tester knows
          beforehand: nothing, some (such as a user account), or full information such as design
          documents. A wider exercise that tests whether your team notices an attack is a different
          thing: see{" "}
          <PageLink href={isPublic(RED_TEAM_GUIDE) ? RED_TEAM_GUIDE : "/services/penetration-testing/red-teaming"}>
            {isPublic(RED_TEAM_GUIDE) ? "red team vs penetration testing" : "red teaming"}
          </PageLink>. If a quote says VAPT, see{" "}
          <PageLink href="/services/penetration-testing/what-is-vapt">what VAPT means</PageLink>.
        </p>
      </Section>

      <Section title="What a penetration test does not tell you" tone="tint">
        <BulletList
          items={[
            "It is a snapshot of one point in time. A change the following week can open a new gap.",
            "It covers only the agreed scope. Systems that are not included will not be reported on.",
            "If the security exceptions are not set correctly, your protection tools can treat the simulated attack as a real threat, which may cause downtime for your systems.",
            "A test that finds nothing does not prove that security is guaranteed. New vulnerabilities appear every day, so a system that is secure today could still be exploited tomorrow.",
          ]}
        />
        <p>
          There is also a difference between a vulnerability assessment and a penetration test. Think of a building. A
          vulnerability assessment spots where the weaknesses could be: a burglar could jump over this fence, climb these
          pipes and open that window to get into the apartment.
        </p>
        <p>
          A penetration tester tries exactly that, then reports back: &ldquo;I got over the fence and climbed the pipes,
          but the lock on that window was strong and I could not enter the apartment.&rdquo; Your next task would be to put
          wiring over the fence and conceal the pipes, so that even the first two steps become harder for an attacker.
        </p>
        <p>
          To see the full comparison, read{" "}
          <PageLink href="/services/penetration-testing/vulnerability-assessment-vs-penetration-testing">
            vulnerability assessment vs penetration testing
          </PageLink>.
        </p>
      </Section>

      <Section title="How PurpleGuard runs a test">
        <p>
          There is no single standard way to run a test, and no one size fits all. A test needs a goal and a defined scope:
          testing a web application or website is different from testing infrastructure and IT operations.
        </p>
        <p>
          There are, however, standard controls, frameworks and references. We align our techniques with MITRE ATT&amp;CK
          and refer to known benchmarks such as the CIS Controls, ISO, NIST and OWASP, for an objective view of what is
          missing and how it failed.
        </p>
        <p>
          Exploitation starts only after your explicit approval, and proofs of concept are reversible.
          If you also use PurpleSOC, our managed SOC, what we find becomes detection rules there. See our{" "}
          <PageLink href="/services/penetration-testing">penetration testing services</PageLink>.
        </p>
        <p>
          Not ready to order a test? A free external exposure report shows what is visible from the
          internet. It is not a penetration test.
        </p>
        <p>
          <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>
        </p>
      </Section>

      <FaqSection
        title="Common questions"
        items={[
          {
            question: "Is penetration testing legal?",
            answer: <p>Yes, when the owner of the system has authorised it in writing. Without permission it is an attack.</p>,
          },
          {
            question: "Can ChatGPT or another AI tool do a penetration test?",
            answer: (
              <p>
                Tools can automate parts of it.{" "}
                <SourceLink href="https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final">NIST SP 800-53</SourceLink>{" "}
                (control CA-8) says penetration testing goes beyond automated vulnerability scanning
                and is done by people and teams with demonstrable skills. We use automated testing
                plus expert validation.
              </p>
            ),
          },
          {
            question: "How often should you test?",
            answer: (
              <div className="space-y-4">
                <p>
                  Organisations with no compliance requirements do not necessarily have a fixed timeframe for retesting. If
                  you are unsure whether your type of organisation needs an annual audit to stay compliant, ask your legal
                  department. Where one applies, the regulator states how often to test, what to test and what the report
                  should include.
                </p>
                <p>
                  PurpleGuard offers penetration testing as an annual service: you can test your systems several times
                  during the year, and retest them after your security team has put the right controls in place.
                </p>
                <p>
                  NIST SP 800-115 says annual penetration testing of a network and its systems may be enough, with lighter
                  checks such as vulnerability scanning in between.
                </p>
              </div>
            ),
          },
        ]}
      />
      <ExposureCta title="See what is exposed before you order a test">
        <p>
          The free external exposure report lists what can be seen from the internet, with no
          commitment. It helps you decide what to test. It is not a penetration test.
        </p>
      </ExposureCta>
    </main>
  );
}
