import {
  BulletList, ExposureCta, FaqSection, OfficeCards, PageHero, PageJsonLd, PageLink,
  Section, SourceLink, StepList, pageMetadata, GuideText,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";

const PATH = "/services/penetration-testing/red-teaming";
const TITLE = "Red Teaming Services in the UAE, Egypt and KSA | PurpleGuard";
const DESCRIPTION =
  "Red team exercises that test your people, process and technology, mapped to MITRE ATT&CK, with a purple team option. UAE, Egypt and KSA.";

export const metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  ogTitle: "Red teaming services",
  ogSubtitle: "Would you notice and stop an attacker?",
  category: "Penetration testing",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Penetration testing", url: "/services/penetration-testing" },
  { name: "Red teaming", url: PATH },
];

export default function RedTeamingPage() {
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[serviceJsonLd({ name: "Red teaming", description: DESCRIPTION, url: PATH })]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="PurpleVAPT"
        title="Red teaming services"
        secondary={{ href: "/contact", label: "Talk to the team" }}
      >
        <p>
          Our red teaming services answer one question: would your team notice, and stop, a real
          attacker? We agree a goal with you, then try to reach it the way an attacker would. The
          exercise is part of PurpleVAPT and is done by our in-house team.
        </p>
      </PageHero>

      <Section title="What a red team assessment tests">
        <p>
          A red team assessment tests people, process and technology against an agreed goal. It does
          not try to list every weakness. NIST describes a{" "}
          <SourceLink href="https://csrc.nist.gov/glossary/term/red_team">red team</SourceLink> as a
          group authorised to emulate an adversary against an organisation&apos;s security posture,
          and treats red team exercises as an extension of penetration testing (
          <SourceLink href="https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final">NIST SP 800-53</SourceLink>,
          control CA-8(2)).
        </p>
        <p>
          The result shows how an attack would unfold in your organisation: which
          steps were seen and which were missed.
        </p>
      </Section>

      <Section title="Adversary simulation: how an exercise runs" tone="tint">
        <p>
          Our adversary simulation is built on the tactics of real threat actors relevant to your
          industry, mapped to MITRE ATT&amp;CK. Techniques can include phishing, credential attacks,
          lateral movement and privilege escalation. The duration is agreed with the goal and scope.
        </p>
        <StepList
          steps={[
            { title: "Agree the goal and the limits", text: "What the team should try to reach, which systems are in scope, and your written authorisation." },
            { title: "Choose the scenarios", text: "Which attacker behaviour to emulate, and where the exercise starts." },
            { title: "Run the attack paths", text: "The team works towards the goal and records each step with its time." },
            { title: "Stop or continue", text: "Agreed rules say when to pause, who to call and what must not be touched." },
            { title: "Report and debrief", text: "We walk your team through what happened and what to change." },
          ]}
        />
        <p>
          Between exercises,{" "}
          <PageLink href="/services/penetration-testing#breach-and-attack-simulation">
            breach and attack simulation
          </PageLink>{" "}
          can repeat known techniques automatically.
        </p>
      </Section>

      <Section title="What you receive">
        <BulletList
          items={[
            "the attack path as a timeline",
            "what was detected and what was missed",
            "a MITRE ATT&CK mapping of the techniques used",
            "fixes for technology and for process",
            "awareness findings, if phishing was in scope",
          ]}
        />
      </Section>

      <Section id="purple-team-assessment" title="Purple team assessment" tone="tint">
        <p>
          In a purple team assessment, attackers and defenders work together. Each technique is run,
          the SOC checks whether it was seen, and the detection is tuned before moving on. A red team
          exercise measures whether defenders notice; purple teaming trains them to.
        </p>
        <p>
          Our purple team services are joint red and blue team exercises. We run both the test and
          the SOC, so findings become detection rules in PurpleSOC, our{" "}
          <PageLink href="/services/managed-soc">managed SOC</PageLink>: we test what we monitor.
          Organisations in the UAE, Egypt and Saudi Arabia that want a purple team assessment can start
          with a scoping call.
        </p>
      </Section>

      <Section title="When to choose red teaming">
        <h3 className="text-xl font-semibold text-slate-900">A good fit when</h3>
        <BulletList
          items={[
            "you already monitor your systems",
            "you have a response process you want to test",
          ]}
        />
        <h3 className="text-xl font-semibold text-slate-900">Not yet when</h3>
        <BulletList
          items={[
            "basic weaknesses have not been tested",
            "nobody is responsible for acting on an alert",
          ]}
        />
        <p>
          In that case start with a{" "}
          <PageLink href="/services/penetration-testing">penetration test</PageLink>. <GuideText href="/services/penetration-testing/red-team-vs-penetration-testing">The full
          argument is in{" "}
          <PageLink href="/services/penetration-testing/red-team-vs-penetration-testing">
            red team vs penetration testing
          </PageLink>.{" "}</GuideText>
        </p>
      </Section>

      <Section title="Red teaming in the UAE, Egypt and Saudi Arabia" tone="tint" wide>
        <p>
          We plan red teaming in the UAE with our Dubai office and red teaming in Egypt with our Cairo
          office. Red teaming in Saudi Arabia is served remotely. Any step that needs someone on site
          is raised when we agree the scope.
        </p>
        <OfficeCards />
      </Section>

      <FaqSection
        items={[
          {
            question: "Is red teaming legal?",
            answer: <p>Yes, when your organisation authorises it in writing. Without permission it is an attack.</p>,
          },
          {
            question: "How much does red teaming cost?",
            answer: <p>It depends on the goal, the scope and the scenarios. We quote after scoping.</p>,
          },
          {
            question: "Will our staff know about it?",
            answer: (
              <p>
                A small agreed group does. In covert testing, IT staff are not told, while upper
                management knows and gives permission (
                <SourceLink href="https://csrc.nist.gov/pubs/sp/800/115/final">NIST SP 800-115</SourceLink>,
                section 2.4.2).
              </p>
            ),
          },
          {
            question: "Can it include phishing?",
            answer: <p>Yes. Phishing simulations aimed at your staff can be part of the scope.</p>,
          },
        ]}
      />
      <ExposureCta title="See what an attacker sees first" />
    </main>
  );
}
