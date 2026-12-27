import Link from "next/link";
import {
  BulletList, CompareTable, CTA_HREF, CTA_LABEL, ExposureCta, FaqSection, OfficeCards, PageHero, PageJsonLd,
  PageLink, Section, SourceLink, pageMetadata, primaryButton,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";

const PATH = "/services/managed-infrastructure/managed-waf";
const DESCRIPTION =
  "A web application firewall on Barracuda for your web apps and APIs, configured, tested, tuned and reported on by PurpleGuard engineers.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Managed WAF for Web Apps and APIs | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "Managed WAF",
  ogSubtitle: "Web applications and APIs",
  category: "Managed infrastructure",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Managed infrastructure", url: "/services/managed-infrastructure" },
  { name: "Managed WAF", url: PATH },
];

export default function ManagedWafPage() {
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[serviceJsonLd({ name: "Managed WAF", description: DESCRIPTION, url: PATH, category: "Managed web application firewall" })]}
      />
      <PageHero crumbs={crumbs} eyebrow="Managed infrastructure" title="Managed WAF for web applications and APIs">
        <p>
          A managed WAF is a web application firewall that our engineers configure, tune and run for you. A network
          firewall checks the connection. A WAF reads the request your application is being asked to act on.
        </p>
      </PageHero>

      <Section title="What is a managed WAF?">
        <p>
          A valid, encrypted connection can still carry a harmful request.{" "}
          <PageLink href="/services/managed-infrastructure/what-is-a-web-application-firewall">A web application firewall</PageLink>{" "}
          inspects that request before it reaches your code. In a managed WAF, the policy work around it is ours.
        </p>
        <p>
          Our service is powered by Barracuda. It is one of the{" "}
          <PageLink href="/services/managed-infrastructure">managed security controls</PageLink> PurpleGuard runs.
        </p>
      </Section>

      <Section title="What does the managed WAF protect against?" tone="tint">
        <p>It helps protect your applications and APIs against:</p>
        <BulletList
          items={[
            <>
              <SourceLink href="https://owasp.org/Top10/2025/">OWASP Top 10</SourceLink> web application risks
            </>,
            <>
              <SourceLink href="https://owasp.org/API-Security/editions/2023/en/0x11-t10/">OWASP API Security Top 10</SourceLink> risks
            </>,
            "Malicious bots, credential stuffing and account takeover",
            "Card skimming on payment pages (this protection supports your work on PCI DSS 4.0 requirements 6.4.3 and 11.6.1)",
          ]}
        />
        <p>
          A WAF does not repair flaws in your code.{" "}
          <PageLink href="/services/penetration-testing">Penetration testing</PageLink> finds them, and the WAF can
          reduce exposure while your developers fix them.
        </p>
      </Section>

      <Section title="What does a managed web application firewall service include?">
        <BulletList
          items={[
            "A first policy configured for each application",
            "Testing in detection mode before anything is blocked",
            "False-positive tuning with your application owners, then a move to blocking after their sign-off",
            "Further tuning on request",
            "Incident reporting, with export to your SIEM",
          ]}
        />
        <p>
          For a walk-through, see{" "}
          <PageLink href="/events/the-front-door-managed-waf-for-apps-apis">
            The Front Door, our webinar in Arabic on managed WAF for apps and APIs
          </PageLink>.
        </p>
        <p>
          <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>
        </p>
      </Section>

      <Section title="WAF as a service, virtual or hardware appliance?" tone="tint" wide>
        <p className="max-w-3xl">
          You can take WAF as a service or run the WAF on an appliance. The choice depends on where you want it to
          live.
        </p>
        <CompareTable
          caption="WAF deployment options"
          head={["Option", "What you need on site", "Who it suits"]}
          rows={[
            ["As a service", "No hardware and no virtual machine", "Teams that want the fastest way to start"],
            ["Virtual appliance", "Your own virtualisation platform", "Teams that want the WAF inside their own environment"],
            ["Hardware appliance", "Physical appliance, with high availability", "Sites from a small office to multi-gigabit traffic"],
          ]}
        />
      </Section>

      <Section title="Who controls the WAF: fully delegated or shared?">
        <p>
          <strong>Fully delegated:</strong> our engineers run the platform for you.
        </p>
        <p>
          <strong>Shared visibility:</strong> deeper controls are shared as agreed, and you can raise changes
          directly.
        </p>
        <p>In both models you keep your dashboard, alerts and reports.</p>
      </Section>

      <Section title="Where do you provide this service?" tone="tint" wide>
        <p className="max-w-3xl">
          Application owners in the UAE and Egypt can talk to our Dubai and Cairo offices. We serve Saudi Arabia
          remotely. PurpleGuard is the MH-Enterprise security brand, founded in 2024.
        </p>
        <OfficeCards />
      </Section>

      <FaqSection
        items={[
          {
            question: "Will the WAF block real users?",
            answer: (
              <p>
                It can if a policy is wrong, so we start in detection mode. We review what would have been blocked,
                tune the policy and only then block.
              </p>
            ),
          },
          {
            question: "Does it protect APIs as well as websites?",
            answer: <p>Yes. APIs are in scope, including the risks on the OWASP API Security Top 10.</p>,
          },
          {
            question: "Can its logs go to our SIEM or SOC?",
            answer: (
              <p>
                Yes, incident data can be exported to your SIEM. If nobody is watching it, ask about our{" "}
                <PageLink href="/services/managed-soc">managed SOC</PageLink>.
              </p>
            ),
          },
          {
            question: "Can you install a WAF that our own team will run?",
            answer: (
              <p>
                Yes, as a{" "}
                <PageLink href="/services/security-implementation#waf-implementation">WAF implementation project</PageLink>{" "}
                with handover to your team.
              </p>
            ),
          },
        ]}
      />
      <ExposureCta title="Check your website from outside">
        <p>
          The free external exposure report checks your website’s security headers, certificate and visible software versions,
          and shows how to fix what it finds. It needs only a domain name, with no commitment. It does not test your
          application for flaws; that is penetration testing.
        </p>
      </ExposureCta>
    </main>
  );
}
