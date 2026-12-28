import Link from "next/link";
import {
  BulletList, CTA_HREF, CTA_LABEL, ExposureCta, FaqSection, GuideByline,
  PageHero, PageJsonLd, PageLink, Section, SourceLink,
  guideJsonLd, pageMetadata, primaryButton, requirePublic,
} from "@/components/page";

const PATH = "/services/managed-infrastructure/cyber-security-for-small-business";
const TITLE = "Cyber Security for Small Business: First Steps | PurpleGuard";
const DESCRIPTION =
  "Five steps in order for a business without a security team: sign-ins, updates, backups, phishing and an incident plan. Then when to get help.";
const HEADLINE = "Cyber security for small business: where to start";

export const metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  ogTitle: "Cyber security for small business",
  ogSubtitle: "Where to start, step by step",
  category: "Guide",
});

const CRUMBS = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Managed infrastructure", url: "/services/managed-infrastructure" },
  { name: "Cyber security for small business", url: PATH },
];

const CISA_SMB = "https://www.cisa.gov/cyber-guidance-small-businesses";

const STEPS = [
  { id: "sign-ins", label: "Protect sign-ins with multi-factor authentication and a password manager." },
  { id: "updates", label: "Keep your devices and software up to date." },
  { id: "backups", label: "Back up your data and test the restore." },
  { id: "phishing", label: "Help staff spot and report phishing." },
  { id: "incident-plan", label: "Write a one-page incident plan." },
];

export default function SmallBusinessGuidePage() {
  requirePublic(PATH);
  return (
    <main>
      <PageJsonLd crumbs={CRUMBS} data={[guideJsonLd({ path: PATH, headline: HEADLINE, description: DESCRIPTION })]} />
      <PageHero crumbs={CRUMBS} eyebrow="Guide" title={HEADLINE} cta={false} secondary={null}>
        <p>
          Cyber security for small business starts with a few habits, done in order: protect sign-ins,
          update software, back up and test, teach staff to spot phishing, and plan for a bad day. You
          can begin this week without a security team.
        </p>
      </PageHero>
      <GuideByline path={PATH} />

      <Section title="Where should a small business start?">
        <ol className="list-decimal space-y-1 pl-6 marker:text-[#6633cc]">
          {STEPS.map((step) => (
            <li key={step.id}>
              <a href={`#${step.id}`} className="inline-flex min-h-11 items-center underline underline-offset-4">{step.label}</a>
            </li>
          ))}
        </ol>
        <p>
          Steps 1, 2 and 4 cover the{" "}
          <SourceLink href="https://www.cisa.gov/cybersecurity-awareness-month">core steps CISA asks everyone to take</SourceLink>.
          Backups and a written plan are there because a business has work and data to lose.
        </p>
      </Section>

      <Section id="sign-ins" title="Step 1: protect sign-ins" tone="tint">
        <p>
          Turn on multi-factor authentication (MFA), a second check after the password. Start with email,
          because a stolen mailbox can be used to reset other accounts and to write as you. Then add
          banking, accounting, file storage and remote access.
        </p>
        <BulletList
          items={[
            "Require it for every administrator account, without exception.",
            "Give staff a password manager, so each account has its own strong password.",
            "Check again after new joiners and new phones; gaps appear there.",
          ]}
        />
        <p>
          <SourceLink href={CISA_SMB}>CISA’s small business guidance</SourceLink> is clear that any MFA is
          better than none. The form that resists phishing is called FIDO (Fast Identity Online), which
          your browser and phone already support.
        </p>
      </Section>

      <Section id="updates" title="Step 2: keep your devices and software up to date">
        <p>
          Always have automatic updates on, for your devices and your applications alike. Patching is one
          of the most cost-effective security practices. An old vulnerability that attackers already know
          is often a bigger threat than a new one that nobody has discovered yet.
        </p>
        <BulletList
          items={[
            "Keep a record of all the devices and software you have. You cannot update what you do not know about. An endpoint management solution can help you control this from one place.",
            "Include network devices such as routers and firewalls, and never leave default passwords unchanged.",
            "Replace any device or software that has reached end of support with a newer model or version.",
          ]}
        />
        <p>
          When the list grows too long to check by hand,{" "}
          <PageLink href="/services/managed-infrastructure/endpoint-management">patch management</PageLink> does it on a schedule.
        </p>
      </Section>

      <Section id="backups" title="Step 3: back up and test the restore" tone="tint">
        <BulletList
          items={[
            "List what you could not work without: accounts, customer records, contracts, shared files.",
            "Back it up on a schedule that matches how much work you can afford to redo.",
            "Keep one encrypted copy offline. Ransomware often looks for backups it can reach and destroys them.",
            "Restore a file, and then a whole system, to prove it works and to learn how long it takes.",
          ]}
        />
        <p>
          An untested backup is just data sitting on storage. If you cannot restore it, you cannot call it
          a backup. See{" "}
          <PageLink href="/services/managed-infrastructure/backup-disaster-recovery">tested backups and disaster recovery</PageLink>.
        </p>
        <p>
          <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>
        </p>
      </Section>

      <Section id="phishing" title="Step 4: help staff spot phishing">
        <p>
          Phishing is a message that lures a user into clicking a link, opening a page or handing
          something over. It can arrive
          by email, text, social media or a phone call. CISA lists{" "}
          <SourceLink href="https://www.cisa.gov/secure-our-world/recognize-and-report-phishing">common signs</SourceLink>:
        </p>
        <BulletList
          items={[
            "urgent or emotional language",
            "a request for personal or financial information",
            "shortened links, or addresses that are slightly misspelled",
          ]}
        />
        <p>
          Give staff one simple way to report a suspicious message, and thank them for using it. Many
          email security tools already build this into almost every message your staff receive, whether
          your email runs on-premises, in the cloud or as a service. Before
          acting on a change of bank details or a payment request, confirm it by phoning a number you
          already hold, never one in the message.
        </p>
        <p>
          Filtering reduces what reaches people. A strong{" "}
          <PageLink href="/services/managed-infrastructure/email-security">email security</PageLink>{" "}
          platform can go as far as detecting impersonation attempts, with AI behavioural analysis that
          picks up anomalies in sending time, language, tone or sending IP address, among other signs.
        </p>
      </Section>

      <Section id="incident-plan" title="Step 5: write a one-page incident plan" tone="tint">
        <p>Write it on a calm day. It should answer:</p>
        <BulletList
          items={[
            "Who decides what happens?",
            "Who do we call: IT, the bank, legal advice, any insurer?",
            "How do we reach each other if email and systems are down?",
            "What do we disconnect, and who is allowed to do it?",
          ]}
        />
        <p>
          Keep a printed copy and one that works offline. Then practise: talk through an example, such
          as a laptop locked by ransomware. CISA’s guidance suggests doing this every quarter.
        </p>
      </Section>

      <Section title="Who should be responsible?">
        <p>Security fails when everyone assumes it is someone else’s job.</p>
        <BulletList
          items={[
            "The owner sets the tone, approves the plan and uses MFA like everyone else.",
            "One named person tracks progress and reports it. They need not be an IT specialist.",
            "Whoever runs your IT applies the technical steps and checks that they stay applied.",
          ]}
        />
        <p>
          Once a year, review the whole picture with the six functions in{" "}
          <SourceLink href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1300.pdf">NIST’s small business quick-start guide</SourceLink>:
          Govern, Identify, Protect, Detect, Respond and Recover.
        </p>
      </Section>

      <Section title="When is it time to get help?" tone="tint">
        <p>Doing it alone stops working when:</p>
        <BulletList
          items={[
            "updates and backup checks keep slipping",
            "alerts arrive and nobody reads them",
            "customers or regulators ask for evidence you cannot produce",
            "you have had an incident and are not sure it is over",
          ]}
        />
        <p>
          NIST’s guide names a managed security service provider as one source of help. Ask any provider
          what they will do, what stays with you, who responds to an alert and when, and what you will
          receive each month. Our guide on{" "}
          <PageLink href="/services/how-to-choose-an-mssp">how to choose an MSSP</PageLink> goes further.
        </p>
        <p>
          We also offer{" "}
          <PageLink href="/services/managed-infrastructure/small-office-security">small business cyber security services</PageLink>{" "}
          for offices that want this run for them.
        </p>
      </Section>

      <FaqSection
        items={[
          { question: "Are small businesses really a target?", answer: <p>Yes. CISA notes that small businesses often lack the resources to defend against damaging threats such as ransomware, which is a reason to do the basics first.</p> },
          { question: "Is antivirus enough?", answer: <p>No. Keep it on every device, but it does not protect a stolen password, replace a backup or stop someone paying a false invoice.</p> },
          { question: "What should we do first after a suspicious email was opened?", answer: <p>Tell your named person at once, without forwarding or replying. If a file was run or the device behaves oddly, disconnect it from the network and get IT to check it. If a password was typed in, change it from another device and check that MFA is on.</p> },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
