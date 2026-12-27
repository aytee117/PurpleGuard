import Link from "next/link";
import {
  BulletList, CTA_HREF, CTA_LABEL, ExposureCta, FaqSection, OfficeCards, PageHero, PageJsonLd, PageLink,
  Section, SourceLink, StepList, pageMetadata, primaryButton,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";

const PATH = "/services/managed-infrastructure/managed-firewall";
const DESCRIPTION =
  "Firewall policy changes, firmware updates and alert review handled by PurpleGuard engineers, for organisations in the UAE, Egypt and Saudi Arabia.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Managed Firewall Services: UAE, Egypt, KSA | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "Managed firewall services",
  ogSubtitle: "UAE, Egypt and Saudi Arabia",
  category: "Managed infrastructure",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Managed infrastructure", url: "/services/managed-infrastructure" },
  { name: "Managed firewall", url: PATH },
];

export default function ManagedFirewallPage() {
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[serviceJsonLd({ name: "Managed firewall", description: DESCRIPTION, url: PATH, category: "Managed firewall services" })]}
      />
      <PageHero crumbs={crumbs} eyebrow="Managed infrastructure" title="Managed firewall services, without running the console yourself">
        <p>
          With managed firewall services, our engineers run your firewall day to day: policy changes, firmware and
          alerts. Your team stops working the console and keeps the decisions.
        </p>
      </PageHero>

      <Section title="What are managed firewall services?">
        <p>
          They are the day-to-day running of a firewall by an outside team. You hand over the rule changes, the
          updates, the alert review and the reporting.
        </p>
        <p>
          You keep what only you can decide: which systems must talk to each other, who needs access and which risks
          you accept. This is one of our{" "}
          <PageLink href="/services/managed-infrastructure">managed security controls</PageLink>.
        </p>
      </Section>

      <Section title="What does a managed firewall include?" tone="tint">
        <BulletList
          items={[
            "Policy changes, made by our engineers",
            "Firmware updates",
            "Alert review, with advice in plain language",
            "A monthly report",
          ]}
        />
        <p>
          On SonicWall{" "}
          <PageLink href="/services/managed-infrastructure/what-is-a-next-generation-firewall">next-generation firewalls</PageLink>,
          we also manage intrusion prevention, anti-malware, content and DNS filtering, application control and
          sandboxing. Which of these apply depends on the model and licences.
        </p>
        <p>
          A network firewall does not read the requests sent to your web application. That is the job of a{" "}
          <PageLink href="/services/managed-infrastructure/managed-waf">managed WAF</PageLink>.
        </p>
      </Section>

      <Section title="How do firewall management services handle a rule change?">
        <p>Good firewall management services treat every change as a small, recorded decision.</p>
        <StepList
          steps={[
            { title: "Request", text: <p>You say what needs to work, and for whom.</p> },
            { title: "Review", text: <p>We check what the change would open and whether a narrower rule will do.</p> },
            { title: "Approve", text: <p>Your named approver agrees it.</p> },
            { title: "Apply", text: <p>We make the change and check the result.</p> },
            { title: "Record", text: <p>The rule, the reason and the approver are written down.</p> },
          ]}
        />
        <p>
          Old and broad rules are a risk because they keep allowing traffic that nobody needs any more. Policy and
          periodic rule review are set out in{" "}
          <SourceLink href="https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf">NIST SP 800-41r1</SourceLink>.
        </p>
        <p>
          <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>
        </p>
      </Section>

      <Section title="New firewall or the one you have?" tone="tint">
        <p>If you need a new firewall, we can supply a SonicWall and run it.</p>
        <p>
          If you keep your current one, we start with a review of the model and its support status. Tell us which
          firewall you run and we will confirm whether we can take it on.
        </p>
      </Section>

      <Section title="What happens when a firewall alert needs investigation?">
        <p>
          The managed firewall service deals with the device: we look at the alert, explain what it means and change
          policy where that is the fix.
        </p>
        <p>
          Connecting it with what identity systems, servers and endpoints saw is SOC work. Our{" "}
          <PageLink href="/services/managed-soc">managed SOC</PageLink> takes in firewall events, denied traffic, VPN
          activity and administrator changes for that purpose.
        </p>
      </Section>

      <Section title="Managed firewall in the UAE, Egypt and Saudi Arabia" tone="tint" wide>
        <div className="max-w-3xl space-y-5">
          <p><strong>Managed firewall in the UAE:</strong> speak to our Dubai office about your sites and the firewalls on them.</p>
          <p><strong>Managed firewall in Egypt:</strong> our Cairo office is your contact for scoping the service.</p>
          <p><strong>Managed firewall in Saudi Arabia:</strong> we deliver the service remotely from our Dubai and Cairo teams.</p>
          <p>PurpleGuard, founded in 2024, is MH-Enterprise&apos;s brand for managed security.</p>
        </div>
        <OfficeCards />
      </Section>

      <FaqSection
        items={[
          {
            question: "Who can change our firewall rules once it is managed?",
            answer: <p>Our engineers make the changes, through the agreed process. You name who may request and approve them.</p>,
          },
          {
            question: "Do we need a next-generation firewall?",
            answer: (
              <p>
                If you want to control applications and block known attacks, not only ports and addresses, then yes.
                We can tell you what your current model already does.
              </p>
            ),
          },
          {
            question: "We are a small office: is there a simpler option?",
            answer: (
              <p>
                Yes. Our{" "}
                <PageLink href="/services/managed-infrastructure/small-office-security">small-office security bundle</PageLink>{" "}
                puts a managed firewall and endpoint protection together.
              </p>
            ),
          },
        ]}
      />
      <ExposureCta title="See which ports answer from the internet">
        <p>
          The free external exposure report lists the open ports and services found for your domain, and shows what to close or
          restrict. It needs only a domain name, with no commitment.
        </p>
      </ExposureCta>
    </main>
  );
}
