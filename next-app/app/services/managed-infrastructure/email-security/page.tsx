import Link from "next/link";
import {
  BulletList, CTA_HREF, CTA_LABEL, ExposureCta, FaqSection, OfficeCards, PageHero, PageJsonLd, PageLink,
  Section, SourceLink, StepList, pageMetadata, primaryButton,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";

const PATH = "/services/managed-infrastructure/email-security";
const DESCRIPTION =
  "Phishing, impersonation and account takeover handled with an added layer around Microsoft 365, managed for you by PurpleGuard.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Managed Email Security for Microsoft 365 | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "Managed email security",
  ogSubtitle: "An added layer for Microsoft 365",
  category: "Managed infrastructure",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Managed infrastructure", url: "/services/managed-infrastructure" },
  { name: "Email security", url: PATH },
];

export default function EmailSecurityPage() {
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[serviceJsonLd({ name: "Managed email security", description: DESCRIPTION, url: PATH, category: "Email security services" })]}
      />
      <PageHero crumbs={crumbs} eyebrow="Managed infrastructure" title="Managed email security for Microsoft 365">
        <p>
          Managed email security adds a layer of protection around your mailboxes, run by our team. It is aimed at
          phishing, business email compromise, account takeover and advanced threats.
        </p>
      </PageHero>

      <Section title="What is managed email security?">
        <p>
          It is email protection that someone operates for you: policies set, detections reviewed, harmful messages
          removed. Buying a filter is only the start.
        </p>
        <p>
          The attacks range from a forged payment request to a real account in the wrong hands. Your domain&apos;s
          reputation is part of it too, which is where DMARC comes in. This sits among our{" "}
          <PageLink href="/services/managed-infrastructure">managed security controls</PageLink>.
        </p>
      </Section>

      <Section title="What do our email security services cover?" tone="tint">
        <p>Our email security services are built on Barracuda Email Protection.</p>
        <BulletList
          items={[
            "Gateway filtering of incoming mail",
            "Impersonation and account-takeover detection",
            "Removal of malicious mail after delivery",
            "DMARC enforcement",
            "Backup of Microsoft 365 data",
            "Email archiving",
            "Phishing simulations for staff",
          ]}
        />
        <p>Which parts are included depends on the plan you choose.</p>
        <p>
          We presented the thinking behind it in{" "}
          <PageLink href="/events/ai-e-mail-protection-e-mail-under-attack">our AI email protection webinar, in Arabic</PageLink>.
        </p>
      </Section>

      <Section title="How does it add to Microsoft 365 email security?">
        <p>Microsoft 365 email security works here in two added layers that act at different moments.</p>
        <StepList
          steps={[
            { title: "Before delivery", text: <p>A gateway filters mail on its way in.</p> },
            {
              title: "Inside the mailbox",
              text: (
                <p>
                  A second layer works within Microsoft 365 to spot impersonation and taken-over accounts, and to remove
                  harmful messages that have already arrived.
                </p>
              ),
            },
          ]}
        />
        <p>
          Account takeover is also an access problem. Our{" "}
          <PageLink href="/services/managed-infrastructure/identity-access-management">identity and access management</PageLink>{" "}
          service covers how people sign in.
        </p>
        <p>
          <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>
        </p>
      </Section>

      <Section title="How do you get to an enforced DMARC policy safely?" tone="tint">
        <p>
          In steps. Enforcing too early can stop your own mail. The standards behind SPF, DKIM and DMARC are explained
          in{" "}
          <SourceLink href="https://csrc.nist.gov/pubs/sp/800/177/r1/final">NIST SP 800-177r1</SourceLink>.
        </p>
        <StepList
          steps={[
            { title: "Monitor", text: <p>Publish a policy of none and read the reports to see who sends as your domain.</p> },
            { title: "Fix legitimate senders", text: <p>Set up SPF and DKIM for every service that should send your mail.</p> },
            { title: "Quarantine", text: <p>Send failing mail to quarantine and watch for anything genuine that gets caught.</p> },
            { title: "Reject", text: <p>Refuse mail that fails.</p> },
          ]}
        />
        <p>From you we need access to your DNS records and a list of the services that send mail for you.</p>
        <p>
          The same work can be delivered as an{" "}
          <PageLink href="/services/security-implementation#email-implementation">email protection implementation project</PageLink>.
          DMARC covers your own domain, not look-alike domains. Those belong to{" "}
          <PageLink href="/services/digital-risk-protection/brand-protection">brand protection</PageLink>.
        </p>
      </Section>

      <Section title="Who does what once it is running?">
        <p>
          We manage the policies, tune detections and remove malicious mail. Your people report what looks
          suspicious, and you decide on exceptions.
        </p>
      </Section>

      <Section title="Where do you provide this service?" tone="tint" wide>
        <p className="max-w-3xl">
          Microsoft 365 organisations in the UAE and Egypt can reach us in Dubai or Cairo, and we serve Saudi Arabia
          remotely. PurpleGuard is a brand of MH-Enterprise and was founded in 2024.
        </p>
        <OfficeCards />
      </Section>

      <FaqSection
        items={[
          {
            question: "Do we need to replace Microsoft 365 protection?",
            answer: <p>No. This is an added layer that works with what Microsoft 365 already does.</p>,
          },
          {
            question: "Can you remove an email that has already been delivered?",
            answer: <p>Yes. Removing malicious mail from mailboxes after delivery is part of the service scope.</p>,
          },
          {
            question: "Does it include staff phishing training?",
            answer: <p>Phishing simulations are available. Whether they are included depends on the plan.</p>,
          },
          {
            question: "Is Microsoft 365 data backed up too?",
            answer: (
              <p>
                It can be. See{" "}
                <PageLink href="/services/managed-infrastructure/backup-disaster-recovery">backup and disaster recovery</PageLink>{" "}
                for how backup and restore work.
              </p>
            ),
          },
        ]}
      />
      <ExposureCta title="Check your email settings from outside">
        <p>
          The free external exposure report checks your SPF, DKIM and DMARC records and your mail server settings, looks for
          domains that resemble yours, and shows how to fix what it finds. It needs only a domain name, with no commitment.
        </p>
      </ExposureCta>
    </main>
  );
}
