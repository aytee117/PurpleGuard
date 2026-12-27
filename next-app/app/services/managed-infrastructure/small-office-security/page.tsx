import Link from "next/link";
import {
  BulletList, CardGrid, CTA_HREF, CTA_LABEL, ExposureCta, FaqSection, OfficeCards,
  PageHero, PageJsonLd, PageLink, Section, pageMetadata, primaryButton, GuideText,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";

const PATH = "/services/managed-infrastructure/small-office-security";
const TITLE = "Small Business Cyber Security Services | PurpleGuard";
const DESCRIPTION =
  "A managed firewall and protection for five devices, with hardware and licences included, run by PurpleGuard engineers for small offices.";

export const metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  ogTitle: "Small business cyber security services",
  ogSubtitle: "PurpleGuard Protect Micro",
  category: "Managed infrastructure",
});

const CRUMBS = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Managed infrastructure", url: "/services/managed-infrastructure" },
  { name: "Small-office security", url: PATH },
];

export default function SmallOfficeSecurityPage() {
  return (
    <main>
      <PageJsonLd
        crumbs={CRUMBS}
        data={[serviceJsonLd({ name: "PurpleGuard Protect Micro", description: DESCRIPTION, url: PATH, category: "Managed small-office security" })]}
      />
      <PageHero crumbs={CRUMBS} eyebrow="PurpleGuard Protect Micro" title="Small business cyber security services">
        <p>
          PurpleGuard Protect Micro gives a small office a managed firewall and managed endpoint
          protection on five devices. Licences and firewall hardware are included. Our engineers run
          it and send you a report every month.
        </p>
      </PageHero>

      <Section title="Which cyber security services does a small business get?" wide>
        <p className="max-w-3xl">
          Protect Micro is one bundle of small business cyber security services, for the office network
          and the computers on it.
        </p>
        <CardGrid
          cards={[
            { title: "A managed firewall", text: "Installed at the edge of your office network, with the hardware included." },
            { title: "Endpoint protection", text: "Managed endpoint protection on five laptops or PCs." },
            { title: "Licences and support", text: "Firewall security subscriptions, endpoint licences and vendor support, in one monthly fee." },
            { title: "Engineers who run it", text: "PurpleGuard engineers make the changes, so you do not have to learn a console." },
            { title: "A monthly report", text: "What was blocked, what is protected and what needs your attention." },
          ]}
        />
        <p className="max-w-3xl">
          <GuideText href="/services/managed-infrastructure/cyber-security-for-small-business">Still working out what your business needs? Read our guide to{" "}
          <PageLink href="/services/managed-infrastructure/cyber-security-for-small-business">
            cyber security for small business
          </PageLink>.{" "}</GuideText>For larger environments, see all our{" "}
          <PageLink href="/services/managed-infrastructure">managed security controls</PageLink>.
        </p>
        <p>
          <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>
        </p>
      </Section>

      <Section title="What does the managed firewall for a small office do?" tone="tint">
        <p>
          A firewall sits between your office and the internet and decides what may pass. The managed
          firewall for a small office in this bundle is a SonicWall TZ80. It is part of the service, so
          there is no box to buy.
        </p>
        <BulletList
          items={[
            "Anti-malware scanning stops known harmful files.",
            "Sandboxing opens suspicious files in an isolated space to see what they do.",
            "Intrusion prevention blocks attempts to break in over the network.",
            "Content and DNS filtering keeps people away from unsafe sites.",
            "Application control lets us restrict risky applications.",
          ]}
        />
      </Section>

      <Section title="How are your laptops and PCs protected?">
        <p>
          Five laptops or PCs get SonicWall endpoint protection. It works on the device itself, so it
          still applies when a laptop leaves the office.
        </p>
        <p>
          We deploy it and manage it. We agree the setup with you before anything is installed. If you
          have more than five devices, you can add them.
        </p>
      </Section>

      <Section title="What do we handle, and what do you see?" tone="tint">
        <p>The daily work is ours. The decisions about your business stay yours.</p>
        <BulletList
          items={[
            "We handle policy changes, firmware and updates.",
            "We review alerts from the firewall and the protected devices.",
            "When something matters, we tell you in plain language what happened and what to do.",
            "Each month you get a report: threats blocked, devices protected and anything that needs your attention.",
          ]}
        />
      </Section>

      <Section title="Is it right for your office?">
        <p>
          It fits a small office with a handful of computers and no one whose job is security. It gives
          you two controls, run properly: one for the network and one for the devices.
        </p>
        <p>You may need something else, or something more:</p>
        <BulletList
          items={[
            <>Larger or multiple sites: look at our <PageLink href="/services/managed-infrastructure/managed-firewall">managed firewall</PageLink> service.</>,
            <>People working remotely: add <PageLink href="/services/managed-infrastructure/sase-ztna">managed secure remote access (SASE and ZTNA)</PageLink> as an option.</>,
            <>Detection across servers, identities and cloud accounts: that is the work of a <PageLink href="/services/managed-soc">managed SOC</PageLink> (security operations centre).</>,
          ]}
        />
      </Section>

      <Section title="Cybersecurity for small businesses in the UAE and beyond" tone="tint" wide>
        <p className="max-w-3xl">
          We offer cybersecurity for small businesses in the UAE and Egypt from our offices in Dubai and
          Cairo, and serve Saudi Arabia remotely. PurpleGuard, founded in 2024, is the managed security
          services brand of MH-Enterprise.
        </p>
        <OfficeCards />
      </Section>

      <FaqSection
        items={[
          { question: "Do we have to buy the firewall?", answer: <p>No. The firewall hardware is included in the service, together with its security licences.</p> },
          { question: "What if we have more than five devices?", answer: <p>You can add more endpoints to the bundle. Tell us how many computers you have and we will size it with you.</p> },
          { question: "Do we need our own IT person to run it?", answer: <p>Not to run the firewall or the endpoint protection. Our engineers handle policy changes, firmware and updates, and explain any alert that needs you.</p> },
          {
            question: "Is this the same as the Sentry Protect plan?",
            answer: (
              <p>
                No. Protect Micro covers your office network and devices. Sentry Protect, part of our{" "}
                <PageLink href="/services/digital-risk-protection">digital risk protection</PageLink> service,
                watches what is exposed outside your business.
              </p>
            ),
          },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
