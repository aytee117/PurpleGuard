import Link from "next/link";
import {
  BulletList, CTA_HREF, CTA_LABEL, ExposureCta, FaqSection, OfficeCards, PageHero, PageJsonLd, PageLink,
  Section, SourceLink, pageMetadata, primaryButton,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";

const PATH = "/services/managed-infrastructure/backup-disaster-recovery";
const DESCRIPTION =
  "Managed backups, offsite copies, restore tests and recovery drills, so your business can recover from ransomware or system failure.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Backup and Disaster Recovery Services | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "Backup and disaster recovery",
  ogSubtitle: "Managed backups and tested recovery",
  category: "Managed infrastructure",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Managed infrastructure", url: "/services/managed-infrastructure" },
  { name: "Backup and disaster recovery", url: PATH },
];

export default function BackupDisasterRecoveryPage() {
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[serviceJsonLd({ name: "Managed backup and disaster recovery", description: DESCRIPTION, url: PATH, category: "Backup and disaster recovery services" })]}
      />
      <PageHero crumbs={crumbs} eyebrow="Managed infrastructure" title="Backup and disaster recovery services with tested recovery">
        <p>
          Our backup and disaster recovery services keep copies of your data and prove that you can restore them.
          Backup protects the data. Disaster recovery gets the business working again.
        </p>
      </PageHero>

      <Section title="What are backup and disaster recovery services?">
        <p>
          A backup is a copy you can restore from. A disaster recovery plan says what gets restored, in what order, by
          whom. Planning of this kind is described in{" "}
          <SourceLink href="https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf">NIST SP 800-34r1</SourceLink>.
        </p>
        <p>
          A managed service takes over the routine that tends to slip: checking jobs, keeping retention right and
          testing restores. It is one of our{" "}
          <PageLink href="/services/managed-infrastructure">managed security controls</PageLink>.
        </p>
      </Section>

      <Section title="What do our BCDR services include?" tone="tint">
        <p>BCDR means business continuity and disaster recovery. Our BCDR services can cover:</p>
        <BulletList
          items={[
            "Servers, databases, file shares and Microsoft 365 data",
            "Backup job monitoring",
            "Retention management",
            "Restore tests",
            "Bare-metal restore, which rebuilds a whole machine onto new or wiped hardware",
            "Recovery drills and a written runbook",
          ]}
        />
        <p>We can build this on Barracuda Backup.</p>
      </Section>

      <Section title="Can the backups survive ransomware?">
        <p>
          They have a much better chance if an attacker cannot reach them. The{" "}
          <SourceLink href="https://www.cisa.gov/stopransomware/ransomware-guide">CISA StopRansomware Guide</SourceLink>{" "}
          warns that many ransomware variants try to find and then delete or encrypt accessible backups. It advises
          keeping offline, encrypted copies and testing them.
        </p>
        <p>
          We design around the 3-2-1 rule: three copies of the data, on two types of storage, with one kept offsite.
          An immutable copy, one that cannot be altered for a set period, or an offsite copy, adds separation. These
          are design choices that lower risk, not a guarantee.
        </p>
        <p>
          Backup is one part of a wider <PageLink href="/solutions/ransomware-defense">ransomware defence</PageLink>.
        </p>
        <p>
          <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>
        </p>
      </Section>

      <Section title="Where do cloud backup services fit?" tone="tint">
        <p>Cloud backup services cover two different needs.</p>
        <p>
          <strong>An offsite copy of on-site systems.</strong> If the building or its network is lost, a copy elsewhere
          is still there.
        </p>
        <p>
          <strong>A separate backup of Microsoft 365 mail and files.</strong> Data held in a cloud service still needs
          a copy you control. Protecting the mailbox from attack is a different job, handled by our{" "}
          <PageLink href="/services/managed-infrastructure/email-security">managed email security</PageLink> service.
        </p>
      </Section>

      <Section title="How fast can we recover?">
        <p>It depends on the system. We agree two targets for each one and then test them in a drill.</p>
        <BulletList
          items={[
            "Recovery time objective (RTO): how long the system may stay down.",
            "Recovery point objective (RPO): how much recent data you can afford to lose, measured back in time.",
          ]}
        />
        <p>A payroll database and an old file archive rarely need the same answer.</p>
      </Section>

      <Section title="Where do you provide this service?" tone="tint" wide>
        <p className="max-w-3xl">
          We plan and run backups for organisations in the UAE and Egypt through our Dubai and Cairo offices, and
          serve Saudi Arabia remotely. PurpleGuard, a brand of MH-Enterprise, was founded in 2024.
        </p>
        <OfficeCards />
      </Section>

      <FaqSection
        items={[
          {
            question: "How often should a restore be tested?",
            answer: <p>There is no single number. We agree the frequency for each system in your plan, according to how much it matters.</p>,
          },
          {
            question: "Do we still need backup if our data is in Microsoft 365?",
            answer: <p>Yes, we recommend it. A separate backup lets you restore mail and files independently of the service that holds them.</p>,
          },
          {
            question: "Can you set up a backup system that we run ourselves?",
            answer: (
              <p>
                Yes, as a{" "}
                <PageLink href="/services/security-implementation#backup-implementation">backup and disaster recovery implementation project</PageLink>.
              </p>
            ),
          },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
