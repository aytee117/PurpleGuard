import Link from "next/link";
import {
  BulletList, CompareTable, CTA_HREF, CTA_LABEL, ExposureCta, FaqSection, OfficeCards, PageHero, PageJsonLd,
  PageLink, Section, SourceLink, StepList, pageMetadata, primaryButton,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";

const PATH = "/services/managed-infrastructure/sase-ztna";
const DESCRIPTION =
  "Give staff access to the applications they need instead of the whole network. SASE and ZTNA policies managed for you by PurpleGuard.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Managed SASE and ZTNA for Remote Access | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "Managed SASE and ZTNA",
  ogSubtitle: "Secure remote access",
  category: "Managed infrastructure",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Managed infrastructure", url: "/services/managed-infrastructure" },
  { name: "SASE and ZTNA", url: PATH },
];

export default function SaseZtnaPage() {
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[serviceJsonLd({ name: "Managed SASE and ZTNA", description: DESCRIPTION, url: PATH, category: "Secure access service edge" })]}
      />
      <PageHero crumbs={crumbs} eyebrow="Managed infrastructure" title="Managed SASE and ZTNA for secure remote access">
        <p>
          Managed SASE delivers networking and security as a cloud service, with our team running the policies. Staff
          reach the applications they need, not your whole network.
        </p>
      </PageHero>

      <Section title="What is managed SASE?">
        <p>
          <PageLink href="/services/managed-infrastructure/what-is-sase">Secure access service edge (SASE)</PageLink>{" "}
          combines network connectivity and security functions in a cloud-delivered service, as{" "}
          <SourceLink href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-215.pdf">NIST SP 800-215</SourceLink>{" "}
          describes. Managed SASE means an outside team sets and looks after the policies.
        </p>
        <p>
          It is part of our <PageLink href="/services/managed-infrastructure">managed security controls</PageLink>.
        </p>
      </Section>

      <Section title="What do our SASE services include?" tone="tint">
        <BulletList
          items={[
            "Zero trust network access (ZTNA): access to a named application after identity and device checks.",
            "Secure web gateway: web filtering and threat protection for users wherever they browse.",
            "Cloud access security broker (CASB): visibility and control over how cloud applications are used.",
            "Access policies: rules based on the user and the context.",
          ]}
        />
        <p>Our SASE services inspect traffic where your policy allows it.</p>
      </Section>

      <Section title="What does managed ZTNA change compared with a VPN?" wide>
        <p className="max-w-3xl">
          A typical VPN places a remote user on the network. Managed ZTNA grants one application at a time and keeps
          checking. Under{" "}
          <SourceLink href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf">zero trust principles (NIST SP 800-207)</SourceLink>,
          being on a network does not earn trust by itself.
        </p>
        <CompareTable
          caption="Typical VPN access compared with ZTNA"
          head={["Question", "Typical VPN", "ZTNA"]}
          rows={[
            ["What can the user reach?", "A network, with what it contains", "The applications the policy allows"],
            ["When is trust checked?", "Mainly at sign-in", "At sign-in and again as device posture changes"],
            ["What can a stolen password open?", "Potentially everything on that network", "Only what that user may reach, if device checks also pass"],
          ]}
        />
        <p className="max-w-3xl">
          Device posture means signals such as patch level, encryption and endpoint health.{" "}
          <PageLink href="/services/managed-infrastructure/endpoint-management">Endpoint management</PageLink> helps
          keep devices in the state your policy expects.
        </p>
        <p className="max-w-3xl">
          A VPN can still be enough where a few known users on company-managed devices need one well-separated internal
          system. We will say so if that is your case.
        </p>
        <p className="max-w-3xl">
          Our session{" "}
          <PageLink href="/events/identity-is-the-new-perimeter">Identity is the New Perimeter, in Arabic</PageLink>,
          covers SASE and device posture.
        </p>
        <p>
          <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>
        </p>
      </Section>

      <Section title="How do you move to zero trust secure remote access?" tone="tint">
        <p>Zero trust secure remote access is reached in stages, while the old route keeps working.</p>
        <StepList
          steps={[
            { title: "Map", text: <p>List your users, the applications they need and how they connect today.</p> },
            { title: "Start with one group", text: <p>Pick a group and a few applications.</p> },
            { title: "Set policies", text: <p>Decide who reaches what, and from which devices.</p> },
            { title: "Extend", text: <p>Add groups and applications as the policies prove themselves.</p> },
            { title: "Retire", text: <p>Remove access routes that are no longer needed.</p> },
          ]}
        />
      </Section>

      <Section title="Who runs the policies?">
        <p>
          PurpleGuard manages policies and exceptions as agreed, from the first rule to later changes and removals. You
          decide who may reach what.
        </p>
      </Section>

      <Section title="Where do you provide this service?" tone="tint" wide>
        <p className="max-w-3xl">
          For multi-site and remote teams in the UAE, Egypt and Saudi Arabia. Our offices are in Dubai and Cairo, and
          we serve Saudi Arabia remotely. PurpleGuard, the security brand of MH-Enterprise, was founded in 2024.
        </p>
        <OfficeCards />
      </Section>

      <FaqSection
        items={[
          {
            question: "Do we have to remove our VPN on day one?",
            answer: <p>No. The move is staged. Your VPN stays for whatever has not yet been moved.</p>,
          },
          {
            question: "Is SASE the same as identity and access management?",
            answer: (
              <p>
                No. SASE uses identity and adds device and traffic checks. Accounts and permissions are managed through{" "}
                <PageLink href="/services/managed-infrastructure/identity-access-management">identity and access management</PageLink>.
              </p>
            ),
          },
          {
            question: "Can a small office get managed remote access?",
            answer: (
              <p>
                Yes, as an add-on to our{" "}
                <PageLink href="/services/managed-infrastructure/small-office-security">small-office security bundle</PageLink>.
              </p>
            ),
          },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
