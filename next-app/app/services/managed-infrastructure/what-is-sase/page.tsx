import Link from "next/link";
import {
  BulletList, CompareTable, CTA_HREF, CTA_LABEL, ExposureCta, FaqSection, GuideByline, GuideText,
  PageHero, PageJsonLd, PageLink, Section, SourceLink, Timeline,
  guideJsonLd, pageMetadata, primaryButton, requirePublic,
} from "@/components/page";

const PATH = "/services/managed-infrastructure/what-is-sase";
const TITLE = "What Is SASE? SASE and ZTNA Explained | PurpleGuard";
const DESCRIPTION =
  "SASE delivers networking and security together as a cloud service. What it includes, how ZTNA fits, how it differs from a VPN and when you need it.";
const HEADLINE = "What is SASE, and how does ZTNA fit in?";

export const metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  ogTitle: "What is SASE?",
  ogSubtitle: "SASE and zero trust network access explained",
  category: "Guide",
});

const CRUMBS = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Managed infrastructure", url: "/services/managed-infrastructure" },
  { name: "What is SASE?", url: PATH },
];

export default function WhatIsSasePage() {
  requirePublic(PATH);
  return (
    <main>
      <PageJsonLd crumbs={CRUMBS} data={[guideJsonLd({ path: PATH, headline: HEADLINE, description: DESCRIPTION })]} />
      <PageHero crumbs={CRUMBS} eyebrow="Guide" title={HEADLINE} cta={false} secondary={null}>
        <p>
          SASE, or secure access service edge, is an architecture that converges networking and security
          functions and delivers them together as one cloud service. Users, branches and applications
          connect to the provider’s nearby points of presence, where the same security policy applies
          wherever they are.
        </p>
      </PageHero>
      <GuideByline path={PATH} />

      <Section title="What is SASE?">
        <p>
          The term SASE is recent. In 2019 Gartner coined the term, as{" "}
          <SourceLink href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-215.pdf">NIST SP 800-215</SourceLink>{" "}
          records. The networking and security services inside it are not new. What changes is that they
          arrive as a single package instead of separate point products.
        </p>
        <p>
          The connecting ends are of two kinds. One is people on laptops and phones, in a branch or at
          home. The other is what they need to reach: applications in your data centre, your offices,
          the cloud or internet sites.
        </p>
      </Section>

      <Section title="What does SASE include?" tone="tint">
        <p>The security services found in most commercial SASE offerings are:</p>
        <BulletList
          items={[
            <><strong>Firewall services:</strong> rules for which traffic may pass.<GuideText href="/services/managed-infrastructure/what-is-a-next-generation-firewall"> See what a <PageLink href="/services/managed-infrastructure/what-is-a-next-generation-firewall">next-generation firewall</PageLink> adds.</GuideText></>,
            <><strong>Secure web gateway:</strong> filters and controls the web access of your users.</>,
            <><strong>Anti-malware:</strong> detects and blocks harmful software in traffic.</>,
            <><strong>Intrusion prevention:</strong> spots and stops attack attempts.</>,
            <><strong>CASB (cloud access security broker):</strong> applies your policy to the use of cloud applications.</>,
            <><strong>Data loss prevention:</strong> helps stop sensitive data leaving where it should not.</>,
          ]}
        />
        <p>
          The networking side is SD-WAN (software-defined wide area networking). It connects sites and
          users over ordinary links and chooses the path by application and network conditions.
        </p>
      </Section>

      <Section title="What is zero trust network access (ZTNA)?">
        <p>
          Zero trust network access gives a user access to a specific application, after checking who
          they are and whether the request meets your policy. It does not hand them the whole network.
          In one line, ZTNA is access per application, on least privilege. ZTNA is not a security product by
          itself: it is a framework that governs access without blindly trusting the requester.
        </p>
        <p>
          The idea behind it is “no implicit trust”. In{" "}
          <SourceLink href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf">NIST SP 800-207</SourceLink>,
          no account or device is trusted only because of where it sits on the network or who owns it.
          Identity and device are checked before a session to a resource is established.
        </p>
        <p>
          We discussed this in a session delivered in Arabic,{" "}
          <PageLink href="/events/identity-is-the-new-perimeter">Identity is the new perimeter</PageLink>.
        </p>
      </Section>

      <Section title="How do SASE and ZTNA differ?" tone="tint" wide>
        <p className="max-w-3xl">
          ZTNA is a way of controlling access to applications. SASE is the wider package, and it can
          include ZTNA.
        </p>
        <CompareTable
          caption="ZTNA compared with SASE"
          head={["Question", "ZTNA", "SASE"]}
          rows={[
            ["What it is", "An access control approach", "An architecture delivered as a cloud service"],
            ["What it covers", "Who may reach which application", "Networking and several security services together"],
            ["Typical reason to adopt", "Replace broad remote access with per-application access", "Apply one policy to users, sites and cloud applications"],
            ["Can stand alone", "Yes", "Yes, and usually includes ZTNA-style access control"],
          ]}
        />
      </Section>

      <Section title="SASE or a VPN: what changes?">
        <p>
          A remote access VPN gives a user an encrypted tunnel into the internal network. It is simple
          and familiar. The difficulty is what a stolen account or an infected laptop can reach once it
          is inside.
        </p>
        <p>
          Joint guidance published by CISA,{" "}
          <SourceLink href="https://www.cisa.gov/resources-tools/resources/modern-approaches-network-access-security">Modern Approaches to Network Access Security</SourceLink>,
          urges organisations to move toward zero trust and SASE. Under these approaches, a user who is
          not explicitly authenticated and authorised for a particular application is refused.
        </p>
        <p>
          A VPN can still be enough where few people connect, they need a small set of internal systems,
          and the VPN is patched, protected by multi-factor authentication and limited by firewall rules.
          Treat it as a system to maintain, not to install and forget.
        </p>
        <p>
          <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>
        </p>
      </Section>

      <Section title="Does your organisation need SASE?" tone="tint" wide>
        <p className="max-w-3xl">It is more likely to fit if:</p>
        <BulletList
          items={[
            "many people work remotely or travel",
            "you connect several sites",
            "most of your applications are in the cloud",
            "you maintain different access rules in different places",
          ]}
        />
        <p className="max-w-3xl">
          It can wait if you work from one office, use mostly local systems and have few remote users.
          You can also adopt it in stages. CISA’s{" "}
          <SourceLink href="https://www.cisa.gov/zero-trust-maturity-model">Zero Trust Maturity Model</SourceLink>,
          written for US agencies, describes progress from traditional to optimal across five pillars.
        </p>
        <Timeline
          steps={[
            { title: "List who needs what", text: <p>Name your users, devices and applications, and how they connect today.</p> },
            { title: "Fix sign-ins first", text: <p>Put multi-factor authentication on accounts and remove access that nobody uses.</p> },
            { title: "Pilot one group", text: <p>Move one team and a few applications, then compare the result before going wider.</p> },
          ]}
        />
        <p className="max-w-3xl">
          If you want it designed and run for you, see{" "}
          <PageLink href="/services/managed-infrastructure/sase-ztna">managed SASE and ZTNA</PageLink>.
        </p>
      </Section>

      <FaqSection
        items={[
          { question: "Is SASE a product or an architecture?", answer: <p>An architecture. Vendors sell services that implement it, and their contents differ, so compare the functions you get rather than the label.</p> },
          { question: "Does SASE replace a firewall?", answer: <p>It can provide firewall services for users and sites from the cloud. Whether you still need a firewall on site depends on what stays inside your building and how it is segmented.</p> },
          {
            question: "Does SASE replace identity and access management?",
            answer: (
              <p>
                No, it works with it. Access decisions depend on knowing who the user is, which is the job
                of <PageLink href="/services/managed-infrastructure/identity-access-management">identity and access management</PageLink>.
              </p>
            ),
          },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
