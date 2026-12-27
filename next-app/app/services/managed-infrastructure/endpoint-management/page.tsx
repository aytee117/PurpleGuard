import Link from "next/link";
import {
  BulletList, CompareTable, CTA_HREF, CTA_LABEL, ExposureCta, FaqSection, OfficeCards, PageHero, PageJsonLd,
  PageLink, Section, SourceLink, StepList, pageMetadata, primaryButton,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";

const PATH = "/services/managed-infrastructure/endpoint-management";
const DESCRIPTION =
  "Operating system and application patching, device inventory and configuration baselines, with status reports, run by PurpleGuard engineers.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Patch Management Services for Endpoints | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "Patch management services",
  ogSubtitle: "Endpoint management by PurpleGuard",
  category: "Managed infrastructure",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Managed infrastructure", url: "/services/managed-infrastructure" },
  { name: "Endpoint management", url: PATH },
];

export default function EndpointManagementPage() {
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[serviceJsonLd({ name: "Patch and endpoint management", description: DESCRIPTION, url: PATH, category: "Patch management services" })]}
      />
      <PageHero crumbs={crumbs} eyebrow="Managed infrastructure" title="Patch management services and endpoint management">
        <p>
          Our patch management services keep your workstations and servers updated: we find what is missing, decide
          what goes first, install it and check that it worked. Endpoint management adds the inventory and settings
          around that work.
        </p>
      </PageHero>

      <Section title="What are patch management services?">
        <p>
          Patch management means identifying, prioritising, installing and verifying updates across an organisation.
          That is the sense of{" "}
          <SourceLink href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf">NIST SP 800-40r4</SourceLink>.
          Patch management services give that routine to an outside team.
        </p>
        <p>
          Delay matters because a published flaw stays open on your devices until someone closes it. CISA, in its{" "}
          <SourceLink href="https://www.cisa.gov/cyber-guidance-small-businesses">guidance for small businesses</SourceLink>,
          calls keeping systems patched one of the most cost-effective practices.
        </p>
        <p>
          It is one of the{" "}
          <PageLink href="/services/managed-infrastructure">managed security controls</PageLink> we run for you.
        </p>
      </Section>

      <Section title="What does managed patch management include?" tone="tint">
        <p>With managed patch management, we take on these tasks for your workstations and servers:</p>
        <BulletList
          items={[
            "Operating system and application updates",
            "Testing before wide rollout, and rollback when an update causes trouble",
            "An inventory of devices, hardware, operating system versions and installed software",
            "Configuration baselines, applied through central policy",
            "Device health monitoring, with alerts when something needs attention",
          ]}
        />
        <p>
          If you want a one-off check of configurations against CIS benchmarks, that is a test type within our{" "}
          <PageLink href="/services/penetration-testing">penetration testing service</PageLink>.
        </p>
      </Section>

      <Section title="How does patch management as a service work?">
        <p>Patch management as a service is a routine, not a one-off clean-up.</p>
        <StepList
          steps={[
            { title: "Inventory", text: <p>We list the devices and software in scope. You tell us what is critical.</p> },
            { title: "Baseline", text: <p>We agree the settings and update rules, including maintenance windows.</p> },
            { title: "Patch", text: <p>We test, then roll out. You approve reboots and exceptions that affect the business.</p> },
            { title: "Verify", text: <p>We check that updates installed, and follow up on devices where they did not.</p> },
            { title: "Report", text: <p>You see patch status and configuration drift.</p> },
          ]}
        />
        <p>
          <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>
        </p>
      </Section>

      <Section title="Endpoint management or managed EDR?" tone="tint" wide>
        <p className="max-w-3xl">
          Endpoint management keeps devices updated and configured. EDR detects and contains attacks on them. Patching
          closes known doors; it does not tell you that someone is already inside.
        </p>
        <CompareTable
          caption="Endpoint management compared with managed EDR"
          head={["Question", "Endpoint management", "Managed EDR"]}
          rows={[
            ["What is it for?", "Fewer known weaknesses", "Finding and stopping attacks"],
            ["Typical work", "Updates, inventory, baselines", "Triage and containment"],
            ["Where it sits", "Managed infrastructure", "Managed SOC"],
          ]}
        />
        <p className="max-w-3xl">
          Many organisations need both. Our{" "}
          <PageLink href="/services/managed-soc/managed-edr">managed EDR service</PageLink> is PurpleSOC Endpoint,
          built on CrowdStrike Falcon.
        </p>
      </Section>

      <Section title="Where do you provide this service?" wide>
        <p className="max-w-3xl">
          Our engineers manage endpoints for organisations in the UAE and Egypt, and serve Saudi Arabia remotely. Call
          the nearer office. PurpleGuard is a brand of MH-Enterprise, founded in 2024.
        </p>
        <OfficeCards />
      </Section>

      <FaqSection
        items={[
          {
            question: "Do you offer network device patch management in Riyadh?",
            answer: (
              <p>
                We serve Saudi customers remotely. Firewall firmware is handled under our{" "}
                <PageLink href="/services/managed-infrastructure/managed-firewall">managed firewall service</PageLink>.
                Ask us about other network devices.
              </p>
            ),
          },
          {
            question: "Can it work alongside our IT helpdesk?",
            answer: (
              <p>
                Yes. We take the patching, baseline and reporting work, and your helpdesk stays with your users. We
                agree at the start who handles what.
              </p>
            ),
          },
          {
            question: "What do we see each month?",
            answer: <p>Patch status, configuration drift and the posture of your devices, including what is still open and why.</p>,
          },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
