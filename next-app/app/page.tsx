import { HomeHeroCarousel } from "@/components/HomeHeroCarousel";
import {
  BulletList, ExposureCta, FaqSection, PageLink, Section, StepList, pageMetadata, GuideText,
} from "@/components/page";
import { ServiceCards, type ServiceCard } from "@/components/service-lines/ServiceCards";
import { ORG_ID, WEBSITE_ID, jsonLdScript } from "@/lib/json-ld";
import { CALENDLY_LINK } from "@/lib/services-data";

const DESCRIPTION =
  "We run your SOC, endpoint, external risk, penetration testing and security controls in the UAE, Egypt and Saudi Arabia. Free exposure report.";

export const metadata = pageMetadata({
  path: "",
  title: "Managed Security Services Provider | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "Managed security services provider",
  ogSubtitle: "UAE, Egypt and Saudi Arabia",
  category: "PurpleGuard",
});

const webPage = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Managed security services provider",
  description: DESCRIPTION,
  url: "https://www.purpleguard.io",
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": ORG_ID },
};

const services: ServiceCard[] = [
  { mark: "soc", title: "Managed SOC (PurpleSOC)", text: "Detection and response on an Open XDR platform, in three packages that differ in analyst hours and response rights.", href: "/services/managed-soc", linkText: "About the managed SOC" },
  { mark: "edr", title: "Managed EDR (PurpleSOC Endpoint)", text: "CrowdStrike Falcon on your Windows, macOS and Linux devices, run by our analysts.", href: "/services/managed-soc/managed-edr", linkText: "About managed EDR" },
  { mark: "sentry", title: "Dark web and brand monitoring (PurpleSentry)", text: "Watches outside your network for leaked credentials, look-alike domains and impersonation.", href: "/services/digital-risk-protection", linkText: "About digital risk protection" },
  { mark: "vapt", title: "Penetration testing (PurpleVAPT)", text: "Our in-house team tests your weak spots and reports what to fix.", href: "/services/penetration-testing", linkText: "About penetration testing" },
  { mark: "firewall", title: "Managed firewall", text: "We run the rules and updates of your perimeter firewall.", href: "/services/managed-infrastructure/managed-firewall", linkText: "About the managed firewall" },
  { mark: "waf", title: "Managed WAF", text: "Protection for your web applications and APIs, operated for you.", href: "/services/managed-infrastructure/managed-waf", linkText: "About the managed WAF" },
  { mark: "email", title: "Email security", text: "Layered defence against phishing, impersonation and account takeover.", href: "/services/managed-infrastructure/email-security", linkText: "About email security" },
  { mark: "backup", title: "Backup and disaster recovery", text: "Copies that an attacker cannot quietly change, and recovery you have rehearsed.", href: "/services/managed-infrastructure/backup-disaster-recovery", linkText: "About backup and recovery" },
  { mark: "identity", title: "Identity and access", text: "Control over who can sign in and what each account may do.", href: "/services/managed-infrastructure/identity-access-management", linkText: "About identity and access" },
  { mark: "sase", title: "SASE and ZTNA", text: "Remote access that checks the user and device for each application.", href: "/services/managed-infrastructure/sase-ztna", linkText: "About SASE and ZTNA" },
  { mark: "endpoint", title: "Endpoint management", text: "Patching and configuration for the laptops and servers your people use.", href: "/services/managed-infrastructure/endpoint-management", linkText: "About endpoint management" },
];

const places = [
  { name: "United Arab Emirates", text: "An office in Dubai.", href: "/locations/uae", link: "PurpleGuard in the UAE" },
  { name: "Egypt", text: "An office in Cairo.", href: "/locations/egypt", link: "PurpleGuard in Egypt" },
  { name: "Saudi Arabia", text: "Served remotely, with no office in the Kingdom.", href: "/locations/saudi-arabia", link: "Services for Saudi Arabia" },
];

export default function HomePage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(webPage) }} />
      <HomeHeroCarousel />

      <Section title="Managed security services we run for you" wide>
        <p className="max-w-3xl">
          Our MSSP services are sold one by one. Take the one you need now and add others when it makes sense.
        </p>
        <ServiceCards cards={services} />
        <p className="max-w-3xl">
          See <PageLink href="/services">all cybersecurity services</PageLink>. For a small office there is{" "}
          <PageLink href="/services/managed-infrastructure/small-office-security">Protect Micro, our small-office bundle</PageLink>,
          and if you only need a platform installed, see our{" "}
          <PageLink href="/services/security-implementation">implementation projects</PageLink>. If an audit is driving the
          work, start with <PageLink href="/solutions/compliance-audit-readiness">compliance and audit readiness</PageLink>.
        </p>
      </Section>

      <Section title="How the service works: we test what we monitor" tone="tint">
        <p>
          An alert feed tells you what was noticed. We also go looking for what an attacker would try, and turn what we
          find into detection rules for our SOC.
        </p>
        <StepList
          steps={[
            { title: "Collect", text: "Logs from the sources you connect, such as firewalls, identity, servers, Microsoft 365 and endpoints." },
            { title: "Detect", text: "Automated detection runs on the platform around the clock." },
            { title: "Respond", text: "What happens next depends on your package: guidance, action after your approval, or action you authorised in advance." },
            { title: "Test", text: "Findings from the exposure report and from penetration tests become new detection rules for PurpleSOC customers." },
          ]}
        />
      </Section>

      <Section title="Managed network security services">
        <p>
          We operate the controls that sit between your people, your applications and the internet:{" "}
          <PageLink href="/services/managed-infrastructure/managed-firewall">firewalls</PageLink>, web application
          firewalls and{" "}
          <PageLink href="/services/managed-infrastructure/sase-ztna">SASE and zero trust remote access</PageLink>.
        </p>
        <p>
          Some PurpleSOC packages also include network detection (NDR), limited to one sensor for a single site.
        </p>
      </Section>

      <Section title="What you get from one managed security service provider" tone="tint">
        <BulletList
          items={[
            "An automated alert for priority 1 events within 15 minutes, on every PurpleSOC package.",
            "A clear rule for who decides: we advise, we act after your approval, or we act on authority you gave in advance.",
            "A monthly security report, and incident reports on the Detect and Sentinel packages.",
            "On managed EDR, findings checked with your team in Arabic or English.",
          ]}
        />
        <p>
          <GuideText href="/services/how-to-choose-an-mssp">If you are still comparing providers, read{" "}
          <PageLink href="/services/how-to-choose-an-mssp">how to choose an MSSP</PageLink>.{" "}</GuideText>For what moves a quote, see{" "}
          <PageLink href="/pricing">how our pricing works</PageLink>.
        </p>
      </Section>

      <Section title="Where we work" wide>
        <div className="grid gap-5 sm:grid-cols-3">
          {places.map((place) => (
            <div key={place.name} className="rounded-[14px] border border-[#d2cedd] bg-white p-6">
              <h3 className="text-xl font-semibold text-slate-900">{place.name}</h3>
              <p className="mt-2 text-base text-slate-600">{place.text}</p>
              <p className="mt-2 flex min-h-11 items-center text-base"><PageLink href={place.href}>{place.link}</PageLink></p>
            </div>
          ))}
        </div>
        <p><PageLink href="/about">More about PurpleGuard</PageLink></p>
      </Section>

      <Section title="The Egypt 2026 threat report" tone="tint">
        <p>
          Our dark web monitoring counted 50 organisations in Egypt posted on ransomware and leak sites from January to
          November 2026. The full report is coming early 2027, with release expected between mid-January and early
          February.
        </p>
        <p><PageLink href="/reports/egypt-threat-report-2026">Read about the Egypt 2026 threat report</PageLink></p>
      </Section>

      <FaqSection
        items={[
          {
            question: "What does a cyber security company do for us day to day?",
            answer: <p>In our case: watch your logs and devices for attacks, look outside your network for leaked data, run security controls, test your defences and report what we saw.</p>,
          },
          {
            question: "Do we have to replace our current tools?",
            answer: <p>No. With managed detection and response our experts work behind the tools you already run.</p>,
          },
          {
            question: "Is someone awake at night?",
            answer: <p>Automated detection runs 24/7 on every package. Analysts are on duty 24/7 in the Sentinel package.</p>,
          },
          {
            question: "How much does it cost?",
            answer: <p>It depends on what you protect, the hours covered by people and how much we may do; see <PageLink href="/pricing">pricing factors</PageLink>.</p>,
          },
        ]}
      />

      <ExposureCta title="Start with what an attacker can see">
        <p>
          Give us your domain name and we show you what is visible from the internet: leaked credentials, look-alike domains, exposed systems and weak settings, with how to fix them. The report is free and commits you
          to nothing.
        </p>
        <p className="mt-3">
          Prefer to talk first?{" "}
          <a href={CALENDLY_LINK} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            Book a discovery call
          </a>
          .
        </p>
      </ExposureCta>
    </main>
  );
}
