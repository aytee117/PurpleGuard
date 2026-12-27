import Link from "next/link";
import {
  BulletList, CTA_HREF, CTA_LABEL, ExposureCta, FaqSection, OfficeCards,
  PageHero, PageJsonLd, PageLink, Section, StepList, pageMetadata, primaryButton,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";

const PATH = "/services/security-implementation";
const TITLE = "Security Implementation Services | PurpleGuard";
const DESCRIPTION =
  "Design, deployment, tuning and handover projects for web application firewalls, email protection and backup, delivered by PurpleGuard engineers.";

export const metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  ogTitle: "Security implementation services",
  ogSubtitle: "Design, deploy, tune and hand over",
  category: "Implementation",
});

const CRUMBS = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Security implementation", url: PATH },
];

const SERVICE = {
  ...serviceJsonLd({ name: "Security implementation services", description: DESCRIPTION, url: PATH, category: "Security implementation" }),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Implementation projects",
    itemListElement: ["WAF implementation", "Email protection implementation", "Backup and DR implementation"].map(
      (name) => ({ "@type": "Service", name }),
    ),
  },
};

export default function SecurityImplementationPage() {
  return (
    <main>
      <PageJsonLd crumbs={CRUMBS} data={[SERVICE]} />
      <PageHero crumbs={CRUMBS} eyebrow="Implementation projects" title="Security implementation services: design, deploy, tune, hand over">
        <p>
          Our security implementation services put a security platform into your environment as a
          project with a start and an end. We design it, install it, tune it and hand it over, for
          example a web application firewall, email protection or backup.
        </p>
      </PageHero>

      <Section title="What are security implementation services?">
        <p>
          A platform that is bought but half configured protects very little. An implementation project
          takes it from licence to working control, with your team involved and able to run it at the
          end.
        </p>
        <p>
          It differs from a managed service in one way that matters: the project finishes. A managed
          service keeps watching and changing the platform month after month; this does not, unless you
          ask us to continue.
        </p>
      </Section>

      <Section title="How do our cybersecurity implementation services run?" tone="tint">
        <p>Our cybersecurity implementation services follow five phases.</p>
        <StepList
          steps={[
            { title: "Design workshop", text: <p>We learn your environment and agree the design, the scope and the cut-over plan. You receive a design to sign off.</p> },
            { title: "Procure and stage", text: <p>Licences and any hardware are obtained, and the base configuration is prepared. You know what is arriving and what you need to provide.</p> },
            { title: "Deploy", text: <p>The platform goes in, in passive or learning mode where it supports one. You see what it would do before it acts.</p> },
            { title: "Tune and cut over", text: <p>We reduce false alarms with your people, then switch to enforcement in agreed maintenance windows.</p> },
            { title: "Test and hand over", text: <p>We test the result and transfer it to you, with documents and training.</p> },
          ]}
        />
        <p>
          <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>
        </p>
      </Section>

      <Section id="waf-implementation" title="WAF implementation">
        <p>
          A WAF implementation places a web application firewall in front of your published applications
          and APIs. We use Barracuda WAF for these projects.
        </p>
        <BulletList
          items={[
            "Make an inventory of applications, host names, certificates and traffic.",
            "Place the WAF as a reverse proxy, so requests reach it before your servers.",
            "Move certificates to the WAF to handle TLS there, and set health checks.",
            "Apply policies for the OWASP Top 10 attack types, bots and brute-force attempts, in learning mode.",
            "Tune false positives with each application owner.",
            "Turn on blocking for each application after sign-off, with logging and alerts.",
          ]}
        />
        <p>
          For ongoing management afterwards, see{" "}
          <PageLink href="/services/managed-infrastructure/managed-waf">managed WAF</PageLink>.
        </p>
      </Section>

      <Section id="email-implementation" title="Email protection implementation" tone="tint">
        <p>
          An email protection implementation adds a layer around Microsoft 365 using Barracuda Email
          Protection.
        </p>
        <BulletList
          items={[
            "Connect the platform to your Microsoft 365 tenant.",
            "Set gateway policies for inbound and outbound mail, including quarantine.",
            "Where the design includes a mail gateway, change mail routing in a planned window.",
            "Switch on detection of impersonation and account takeover, and removal of harmful messages after delivery.",
            "Draw up a DMARC plan that moves your domain from monitoring towards enforcement.",
            "Configure Microsoft 365 backup and email archiving where they are in scope.",
            "Run a first phishing simulation and share the results.",
          ]}
        />
        <p>
          To have it operated for you, see{" "}
          <PageLink href="/services/managed-infrastructure/email-security">managed email security</PageLink>.
        </p>
      </Section>

      <Section id="backup-implementation" title="Backup and DR implementation">
        <p>
          A backup and DR implementation (DR means disaster recovery) builds a backup you can restore
          from, using Barracuda Backup.
        </p>
        <BulletList
          items={[
            "Agree for each system how much data you can lose and how quickly it must return.",
            "Design to the 3-2-1 rule: three copies, on two kinds of storage, one offsite, with immutable or offsite copies against ransomware.",
            "Install the platform and set schedules and retention.",
            "Test restores of files and applications, and a bare-metal restore onto empty hardware.",
            "Run a recovery drill and write the runbook.",
          ]}
        />
        <p>
          For day-to-day operation, see our{" "}
          <PageLink href="/services/managed-infrastructure/backup-disaster-recovery">backup and disaster recovery services</PageLink>.
        </p>
      </Section>

      <Section title="What do you receive at handover?" tone="tint">
        <BulletList
          items={[
            "As-built documents that record how the platform is configured.",
            "Runbooks for routine tasks and for when something goes wrong.",
            "Administrator training.",
            "Knowledge transfer to the people who will own it.",
          ]}
        />
        <p>
          It is worth testing what was just deployed. An independent{" "}
          <PageLink href="/services/penetration-testing">penetration test</PageLink> shows what still gets through.
        </p>
      </Section>

      <Section title="What happens after handover?">
        <p>
          You have two choices. Run the platform yourself with the documents and training, or continue
          with the matching managed service. Both are sound; it depends on who has the time to watch it.
        </p>
        <p>
          The options are listed under{" "}
          <PageLink href="/services/managed-infrastructure">managed security controls</PageLink>.
        </p>
      </Section>

      <Section title="Where do you provide this service?" tone="tint" wide>
        <p className="max-w-3xl">
          We serve the United Arab Emirates and Egypt from our offices in Dubai and Cairo, and Saudi
          Arabia remotely. PurpleGuard, founded in 2024, is the managed security services brand of
          MH-Enterprise. To scope a project, <PageLink href="/contact">contact us</PageLink>.
        </p>
        <OfficeCards />
      </Section>

      <FaqSection
        items={[
          { question: "How long does an implementation take?", answer: <p>It depends on the platforms, the number of systems and your change process. We agree the plan in the design workshop.</p> },
          { question: "What do we need to provide?", answer: <p>Named contacts, access to the systems involved, change approvals, and application owners who can help test.</p> },
          { question: "Will it interrupt our users?", answer: <p>We plan cut-overs for agreed maintenance windows and test before enforcing, to keep disruption low.</p> },
          { question: "Do you fix application code?", answer: <p>No. A project can shield an application, but changes to its code stay with its developers.</p> },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
