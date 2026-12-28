import Link from "next/link";
import {
  BulletList, CompareTable, CTA_HREF, CTA_LABEL, ExposureCta, FaqSection, GuideByline,
  PageHero, PageJsonLd, PageLink, Section, SourceLink,
  guideJsonLd, pageMetadata, primaryButton, requirePublic,
} from "@/components/page";

const PATH = "/services/managed-infrastructure/what-is-a-next-generation-firewall";
const TITLE = "What Is a Next-Generation Firewall (NGFW)? | PurpleGuard";
const DESCRIPTION =
  "A next-generation firewall sees applications, not only ports and addresses. Its features, how it differs from UTM and WAF, and what to plan.";
const HEADLINE = "What is a next-generation firewall (NGFW)?";

export const metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  ogTitle: "What is a next-generation firewall?",
  ogSubtitle: "What an NGFW adds to a traditional firewall",
  category: "Guide",
});

const CRUMBS = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Managed infrastructure", url: "/services/managed-infrastructure" },
  { name: "What is an NGFW?", url: PATH },
];

const NIST_215 = "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-215.pdf";
const NIST_41 = "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf";

export default function WhatIsNgfwPage() {
  requirePublic(PATH);
  return (
    <main>
      <PageJsonLd crumbs={CRUMBS} data={[guideJsonLd({ path: PATH, headline: HEADLINE, description: DESCRIPTION })]} />
      <PageHero crumbs={CRUMBS} eyebrow="Guide" title={HEADLINE} cta={false} secondary={null}>
        <p>
          A next-generation firewall (NGFW) is a firewall that understands which application is
          talking, not only the addresses, ports and connection state. It keeps the traffic control of a
          traditional firewall and adds inspection up to the application layer, so its rules can follow
          what the traffic is. Some firewall technologies go as deep as memory, an approach known as deep
          memory inspection, to see malicious behaviour at a much deeper level. Others inspect the data
          packets for threats hidden inside traffic that looks harmless.
        </p>
      </PageHero>
      <GuideByline path={PATH} />

      <Section title="What is an NGFW?">
        <p>
          The core difference lies in the layers at which the firewall operates. Traditional, older
          firewalls act on layers 3 and 4 of the network model, which cover addresses and ports. A
          next-generation firewall can also look at layer 7, the application layer, for threats that only
          execute at that level, which gives you more protection and wider visibility.
        </p>
        <p>
          In practice, two kinds of traffic can use the same port and still be treated differently,
          because the firewall can tell them apart.
        </p>
      </Section>

      <Section title="Which features make a firewall an NGFW?" tone="tint">
        <p><SourceLink href={NIST_215}>NIST SP 800-215</SourceLink> names these NGFW capabilities:</p>
        <BulletList
          items={[
            <><strong>Deep packet inspection:</strong> reads inside packets, not only their headers.</>,
            <><strong>TLS decryption and inspection:</strong> opens encrypted traffic so that its content can be checked.</>,
            <><strong>Intrusion prevention:</strong> recognises attack patterns and blocks them.</>,
          ]}
        />
        <p>
          Many products also include application control, which allows or restricts named applications,
          and content filtering, which limits the sites people can reach. Check which features are active
          and licensed on any device you compare.
        </p>
      </Section>

      <Section title="Traditional firewall or next-generation firewall?" wide>
        <p className="max-w-3xl">
          Traditional firewalls use packet filtering, which judges each packet by its header, and{" "}
          <SourceLink href={NIST_41}>stateful inspection</SourceLink>, which also tracks the state of each
          connection.
        </p>
        <CompareTable
          caption="Traditional firewall compared with next-generation firewall"
          head={["Question", "Traditional firewall", "Next-generation firewall"]}
          rows={[
            ["What it inspects", "Headers and connection state", "Headers, state and application data"],
            ["Decisions it can make", "Allow or block by address, port and protocol", "Also by application and content, with attack blocking"],
            ["Typical use", "Separating networks with simple, stable rules", "Controlling how people and systems use the internet and each other"],
          ]}
        />
      </Section>

      <Section title="NGFW, UTM or WAF?" tone="tint" wide>
        <p className="max-w-3xl">The three overlap, but they answer different needs.</p>
        <CompareTable
          caption="NGFW, UTM and WAF compared"
          head={["Term", "What it is", "Main focus"]}
          rows={[
            ["NGFW", "A firewall with application awareness and deeper inspection", "Traffic between networks and to the internet"],
            ["UTM (unified threat management)", "Many security functions in one device, such as firewall, intrusion prevention, VPN, gateway antivirus and content filtering", "Simple management from one console"],
            ["WAF (web application firewall)", "A specialised firewall in front of web servers", "Attacks on web applications only"],
          ]}
        />
        <p className="max-w-3xl">
          An NGFW and a UTM device can look alike on a specification sheet. NIST SP 800-41 Revision 1
          notes the trade-off of combining functions: one system is simpler, but it needs the capacity to
          run every task you give it. For web applications, read about the{" "}
          <PageLink href="/services/managed-infrastructure/what-is-a-web-application-firewall">web application firewall</PageLink>.
        </p>
        <p>
          <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>
        </p>
      </Section>

      <Section title="What should you plan before choosing one?">
        <BulletList
          items={[
            "TLS inspection needs a written policy: what is decrypted, what is left alone and who is told.",
            "Size the device for the traffic with inspection switched on, not with it off.",
            "Rules need upkeep. Name who reviews them and how changes are approved.",
            "Security subscriptions need renewing. Put the dates in your plan.",
            "Choose the form: an appliance on site, software in a virtual machine, or a cloud service (firewall as a service).",
          ]}
        />
        <p>
          If you do not want to run it yourself, our{" "}
          <PageLink href="/services/managed-infrastructure/managed-firewall">managed firewall services</PageLink>{" "}
          cover that work.
        </p>
      </Section>

      <FaqSection
        items={[
          { question: "Does an NGFW replace a WAF?", answer: <p>No. An NGFW controls network traffic broadly, while a WAF is built to judge requests to your web applications. Public applications that matter usually warrant a WAF as well.</p> },
          {
            question: "Does a small office need an NGFW?",
            answer: (
              <p>
                It helps if staff rely on the internet and nobody watches the network. What matters is that
                someone keeps it updated; our <PageLink href="/services/managed-infrastructure/small-office-security">small-office security</PageLink>{" "}
                bundle includes a managed one.
              </p>
            ),
          },
          { question: "Can an NGFW run in the cloud?", answer: <p>Yes. It can run as software in a cloud virtual machine or be bought as a cloud service, often called firewall as a service.</p> },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
