import Link from "next/link";
import {
  CardGrid, CTA_HREF, CTA_LABEL, ExposureCta, FaqSection, OfficeCards, PageHero, PageJsonLd, PageLink,
  Section, pageMetadata, primaryButton,
} from "@/components/page";
import { collectionPageJsonLd, serviceJsonLd } from "@/lib/json-ld";
import { isPublic } from "@/lib/site-routes";

const PATH = "/services/managed-infrastructure";
const DESCRIPTION =
  "Endpoint patching, firewall, WAF, email, backup, identity and SASE controls, run by PurpleGuard engineers. Start with a free exposure report.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Managed Security Controls and Infrastructure | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "Managed security controls",
  ogSubtitle: "Run by PurpleGuard engineers",
  category: "Managed infrastructure",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Managed infrastructure", url: PATH },
];

const controls = [
  {
    title: "Patch and endpoint management",
    href: `${PATH}/endpoint-management`,
    text: "Keeps workstations and servers updated and configured. We patch, keep the inventory, apply your baseline and report drift.",
  },
  {
    title: "Managed firewall",
    href: `${PATH}/managed-firewall`,
    text: "Protects the edge of your network. We handle rule changes and firmware, review alerts and report each month.",
  },
  {
    title: "Managed WAF",
    href: `${PATH}/managed-waf`,
    text: "Shields public web applications and APIs. We write the first policy, test it, tune it and report incidents.",
  },
  {
    title: "Managed email security",
    href: `${PATH}/email-security`,
    text: "Adds a layer around Microsoft 365 against phishing, impersonation and account takeover. We manage policies and removal.",
  },
  {
    title: "Backup and disaster recovery",
    href: `${PATH}/backup-disaster-recovery`,
    text: "Protects your data and your ability to restart. We watch backup jobs, test restores and keep the recovery runbook.",
  },
  {
    title: "Identity and access management",
    href: `${PATH}/identity-access-management`,
    text: "Controls who can reach what. We run multi-factor authentication, access policies, joiners and leavers, and access reviews.",
  },
  {
    title: "Managed SASE and ZTNA",
    href: `${PATH}/sase-ztna`,
    text: "Gives remote staff access to the applications they need, not the whole network. We manage the policies and exceptions.",
  },
  {
    title: "Small-office security bundle",
    href: `${PATH}/small-office-security`,
    text: "A managed SonicWall firewall with endpoint protection on five devices, hardware and licences included.",
  },
];

const guides = [
  { href: `${PATH}/what-is-sase`, label: "What SASE is" },
  { href: `${PATH}/what-is-a-web-application-firewall`, label: "What a web application firewall is" },
  { href: `${PATH}/what-is-a-next-generation-firewall`, label: "What a next-generation firewall is" },
  { href: `${PATH}/cyber-security-for-small-business`, label: "Cyber security for a small business" },
].filter((guide) => isPublic(guide.href));

export default function ManagedInfrastructurePage() {
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[
          serviceJsonLd({ name: "Managed security controls", description: DESCRIPTION, url: PATH, category: "Managed security services" }),
          collectionPageJsonLd({
            name: "Managed security controls",
            description: DESCRIPTION,
            url: PATH,
            items: controls.map((control) => ({ name: control.title, url: control.href })),
          }),
        ]}
      />
      <PageHero crumbs={crumbs} eyebrow="Managed infrastructure" title="Managed security controls, run by PurpleGuard engineers">
        <p>
          You can hand us the managed security controls that take steady work: patching, firewalls, web and email
          protection, backup, identity and remote access. We run each one. You keep the business decisions.
        </p>
      </PageHero>

      <Section title="Which security controls can you hand over?" wide>
        <p className="max-w-3xl">
          Eight managed security controls, each with its own page. Take the one that hurts most, or several together.
        </p>
        <CardGrid cards={controls} />
        <p>
          <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>
        </p>
      </Section>

      <Section title="Who does what in a managed control?" tone="tint">
        <p>
          We configure, tune, maintain and report. You decide what the business needs: who may access a system, which
          risks you accept and when an agreed change can go ahead.
        </p>
        <p>
          The split is written per control, because the work differs. A web application firewall, for example, can be
          fully delegated to our engineers or run with shared visibility. Hours, response times and terms are agreed
          in the scope for each control.
        </p>
      </Section>

      <Section title="How does a managed control start?">
        <p>There are two routes.</p>
        <p>
          <strong>You already have the control.</strong> Tell us what you run today. We look at it and confirm whether
          and how we can take it over.
        </p>
        <p>
          <strong>You need it built.</strong> We design, deploy and tune it as a{" "}
          <PageLink href="/services/security-implementation">security implementation project</PageLink>, hand it over,
          and then manage it if you want us to.
        </p>
      </Section>

      <Section title="Controls, or a SOC that watches them?" tone="tint">
        <p>
          Managed infrastructure is about running a control well. A <PageLink href="/services/managed-soc">managed SOC</PageLink>{" "}
          is about detection and response across controls: it reads signals from firewalls, identity and email
          security together, and acts on what they show.
        </p>
        <p>
          Endpoint detection and response sits on that side. See{" "}
          <PageLink href="/services/managed-soc/managed-edr">managed EDR</PageLink> if you need attacks on devices
          detected and contained.
        </p>
      </Section>

      <Section title="Where do you provide this service?" wide>
        <p className="max-w-3xl">
          We serve organisations in the UAE, Egypt and Saudi Arabia from our offices in Dubai and Cairo. PurpleGuard,
          founded in 2024, is the managed security services brand of MH-Enterprise.
        </p>
        <OfficeCards />
        {guides.length > 0 && (
          <p className="text-base">
            Background reading:{" "}
            {guides.map((guide, i) => (
              <span key={guide.href}>
                {i > 0 && " · "}
                <PageLink href={guide.href}>{guide.label}</PageLink>
              </span>
            ))}
          </p>
        )}
      </Section>

      <FaqSection
        items={[
          {
            question: "Can I take one control without the others?",
            answer: <p>Yes. Each control has its own scope. Start with one and add others when you need them.</p>,
          },
          {
            question: "Is managed EDR part of managed infrastructure?",
            answer: (
              <p>
                No. Managed EDR is part of the managed SOC side. Endpoint management here covers patching, inventory
                and policies.
              </p>
            ),
          },
          {
            question: "Which option fits a small office?",
            answer: (
              <p>
                Start with the <PageLink href={`${PATH}/small-office-security`}>small-office security bundle</PageLink>.
                It combines a managed firewall and endpoint protection, so you do not buy and run them separately.
              </p>
            ),
          },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
