import Link from "next/link";
import {
  BulletList, CTA_HREF, CTA_LABEL, ExposureCta, FaqSection, OfficeCards, PageHero, PageJsonLd, PageLink,
  Section, SourceLink, StepList, pageMetadata, primaryButton,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";

const PATH = "/services/managed-infrastructure/identity-access-management";
const DESCRIPTION =
  "Who gets access to what, run for you: multi-factor authentication, single sign-on, access policies and access reviews by PurpleGuard.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Identity and Access Management Services | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "Identity and access management",
  ogSubtitle: "Sign-in security and access reviews",
  category: "Managed infrastructure",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Managed infrastructure", url: "/services/managed-infrastructure" },
  { name: "Identity and access management", url: PATH },
];

export default function IdentityAccessManagementPage() {
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[serviceJsonLd({ name: "Managed identity and access management", description: DESCRIPTION, url: PATH, category: "Identity and access management services" })]}
      />
      <PageHero crumbs={crumbs} eyebrow="Managed infrastructure" title="Identity and access management services">
        <p>
          Identity and access management services decide who gets access to what, under which conditions and for how
          long, and keep that true as people join, move and leave. We run it with you.
        </p>
      </PageHero>

      <Section title="What are identity and access management services?">
        <p>
          Identity and access management (IAM) is the set of rules and tools that governs access: who may open which
          system, under which conditions and for how long.
        </p>
        <p>
          The service runs those rules for you, so they do not drift. It belongs to our{" "}
          <PageLink href="/services/managed-infrastructure">managed security controls</PageLink>.
        </p>
      </Section>

      <Section title="What do our IAM services include?" tone="tint">
        <p>Our IAM services work on your identity platform. Tell us which one you use.</p>
        <BulletList
          items={[
            "Multi-factor authentication (MFA) and single sign-on",
            "Conditional access: rules that weigh the context of a sign-in",
            "Joiner, mover and leaver handling",
            "Periodic access reviews",
            "Least privilege, so that accounts hold only what the job needs",
            "Identity and access reporting",
          ]}
        />
      </Section>

      <Section title="How does managed identity and access management run day to day?">
        <p>Managed identity and access management follows a steady cycle.</p>
        <StepList
          steps={[
            { title: "Assess", text: <p>We look at your accounts, privileges and sign-in settings.</p> },
            { title: "Set policies", text: <p>We propose the rules and you agree them.</p> },
            { title: "Roll out in groups", text: <p>We start with a small group, then extend, so that problems stay small.</p> },
            { title: "Review access", text: <p>System owners confirm who still needs what.</p> },
            { title: "Report", text: <p>You see what changed, what was removed and what is still open.</p> },
          ]}
        />
        <p>
          You always approve who gets access. The principle of granting the least access needed for a task is part of{" "}
          <SourceLink href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf">NIST SP 800-207</SourceLink>.
        </p>
        <p>
          <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>
        </p>
      </Section>

      <Section title="What can IAM not see on its own?" tone="tint">
        <p>
          IAM checks identity at sign-in. A phished link, an app that was granted access, or a stale service account can
          still expose you afterwards.
        </p>
        <BulletList
          items={[
            <>
              Device checks during the session come with{" "}
              <PageLink href="/services/managed-infrastructure/sase-ztna">managed SASE and ZTNA</PageLink>.
            </>,
            <>
              Leaked credentials are found by{" "}
              <PageLink href="/services/digital-risk-protection/dark-web-monitoring">dark web monitoring</PageLink>.
            </>,
            <>
              Suspicious sign-ins and privilege changes are detected by our{" "}
              <PageLink href="/services/managed-soc">managed SOC</PageLink>.
            </>,
          ]}
        />
        <p>
          We discussed these gaps in{" "}
          <PageLink href="/events/identity-is-the-new-perimeter">Identity is the New Perimeter, our webinar in Arabic</PageLink>.
        </p>
      </Section>

      <Section title="Where do you provide this service?" wide>
        <p className="max-w-3xl">
          Whether your teams sit in the UAE, Egypt or Saudi Arabia, contact our Dubai or Cairo office. Work in Saudi
          Arabia is remote. PurpleGuard was founded in 2024 as a brand of MH-Enterprise.
        </p>
        <OfficeCards />
      </Section>

      <FaqSection
        items={[
          {
            question: "Which form of MFA should we use?",
            answer: (
              <p>
                Any MFA is better than none. FIDO is the phishing-resistant option, as CISA explains in its{" "}
                <SourceLink href="https://www.cisa.gov/cyber-guidance-small-businesses">guidance for small businesses</SourceLink>.
              </p>
            ),
          },
          {
            question: "What is the difference between IAM and ZTNA?",
            answer: (
              <p>
                IAM manages identities and their permissions. Zero trust network access (ZTNA) uses that identity, with
                device checks, to decide each connection to an application.
              </p>
            ),
          },
          {
            question: "Will you decide who gets access?",
            answer: <p>No. You approve access. We apply your decisions, remind you to review them and report on them.</p>,
          },
        ]}
      />
      <ExposureCta title="See which logins have already leaked">
        <p>
          The free external exposure report shows work accounts found in leaked collections and logins captured by
          password-stealing malware, with passwords masked. It needs only a domain name, with no commitment.
        </p>
      </ExposureCta>
    </main>
  );
}
