import {
  BulletList, ExposureCta, FaqSection, GuideByline, PageHero, PageJsonLd, PageLink, Section,
  guideJsonLd, pageMetadata, requirePublic,
} from "@/components/page";
import { Sources } from "../_components/Sources";

const PATH = "/industries/retail-hospitality";
const H1 = "Retail and hospitality cybersecurity";
const DESCRIPTION =
  "Fake shops and booking pages, what PCI DSS means for a merchant, protecting many branches and where to start.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Retail and Hospitality Cybersecurity Guide | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: H1,
  ogSubtitle: "Fake booking pages, card payments and many small sites",
  category: "Industries",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Industries", url: "/industries" },
  { name: "Retail and hospitality", url: PATH },
];

export default function RetailHospitalityPage() {
  requirePublic(PATH);
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path: PATH, headline: H1, description: DESCRIPTION })]} />
      <PageHero crumbs={crumbs} eyebrow="Retail and hospitality" title={H1}>
        <p>
          Retail cybersecurity, for shops and hotels alike, starts from three facts. Customers pay on
          pages that criminals can copy. Cards pass through many tills and desks. Branches rarely have
          anyone from IT on site.
        </p>
      </PageHero>
      <GuideByline path={PATH} />

      <Section title="Fake shops and fake booking pages">
        <p>
          Criminals borrow your name through look-alike domains, fake social pages and fake apps. The
          customer pays the fraudster, then brings the complaint to you.
        </p>
        <BulletList
          items={[
            "Example, a shop: an advert leads to a copy of your online store on a slightly different domain, offering a clearance sale. The orders never arrive.",
            "Example, a hotel: a cloned reservation page asks for a deposit, and the guest learns at check-in that no room is booked.",
          ]}
        />
        <p>
          PurpleSentry Brand looks for these and requests their removal. It acts on fraud and
          impersonation only, never on bad reviews. See{" "}
          <PageLink href="/services/digital-risk-protection/brand-protection">brand protection and takedowns</PageLink>.
        </p>
      </Section>

      <ExposureCta title="Is someone already posing as you?">
        <p>
          The free external exposure report shows look-alike domains and leaked credentials connected
          to your domain name.
        </p>
      </ExposureCta>

      <Section title="Card payments: what PCI DSS means for a merchant" tone="tint">
        <p>
          PCI DSS applies to any organisation that stores, processes or transmits cardholder data, or
          that can affect its security. Merchants of every size are included. The payment brands run
          the compliance programmes and decide who has to validate, so a small merchant should ask its
          acquirer (the bank that takes its card payments).
        </p>
        <p>
          Version 4.0.1 has been the only active version since 4.0 was retired on 31 December 2024.
          Under Requirement 6, patches for critical vulnerabilities are installed within 30 days, and
          scripts on payment pages are managed. Encrypting card data is generally not enough, by
          itself, to take it out of scope.
        </p>
        <p>
          Reports from <PageLink href="/services/penetration-testing">our penetration testing</PageLink>{" "}
          map findings to PCI DSS. We are not presented as a Qualified Security Assessor or an Approved
          Scanning Vendor.
        </p>
        <Sources
          items={[
            { label: "PCI Security Standards Council, PCI DSS", href: "https://www.pcisecuritystandards.org/standards/pci-dss/" },
            { label: "PCI Security Standards Council, merchants", href: "https://www.pcisecuritystandards.org/merchants/" },
            { label: "PCI SSC, Just Published: PCI DSS v4.0.1", href: "https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1" },
          ]}
        />
      </Section>

      <Section title="Hospitality cybersecurity: guests, bookings and shared networks">
        <p>
          Hospitality cybersecurity differs because a hotel is open to strangers by design. The front
          desk opens attachments from people it has never met. Guests join the Wi-Fi in a building that
          also runs reservations and accounts. Third-party booking platforms and loyalty accounts hold
          guest details outside your walls.
        </p>
        <BulletList
          items={[
            <><PageLink href="/services/managed-infrastructure/email-security">Email security</PageLink> for the mailboxes that receive requests from the public.</>,
            "A next-generation firewall that separates guest Wi-Fi from back-office systems.",
            "Identity management, so each member of staff has their own access and loses it on leaving.",
            "Monitoring for leaked credentials, including those of booking and loyalty accounts on your domain.",
          ]}
        />
      </Section>

      <Section title="Many branches, no IT team on site" tone="tint">
        <p>
          To cover 20 shops without 20 engineers, give each one the same small, managed set.
          Protect Micro, offered in the UAE and Egypt, is a managed SonicWall firewall with the
          hardware included, protection for 5 devices and all licences. PurpleGuard engineers handle
          policy changes and firmware, and you get a monthly report. You can add more endpoints.
        </p>
        <p>
          Read about the{" "}
          <PageLink href="/services/managed-infrastructure/small-office-security">small-office security bundle</PageLink>.
          Head office and the data centre usually need more:{" "}
          <PageLink href="/services/managed-soc">PurpleSOC monitoring</PageLink>, with PurpleSOC
          Endpoint from 10 devices.
        </p>
      </Section>

      <Section title="Online stores: keep the checkout honest">
        <p>
          A <PageLink href="/services/managed-infrastructure/managed-waf">managed WAF</PageLink> stands
          in front of the web shop against OWASP Top 10 attacks, bots and password guessing. We also
          advise a penetration test before your peak season. That is our advice, not a rule.
        </p>
      </Section>

      <Section title="Customer data: the short version by country" tone="tint">
        <p>
          If customer data leaks, the law where you operate decides what follows. In the UAE, Federal
          Decree Law No. 45 of 2021 on personal data protection has been in force since 2 January 2022,
          and companies are required to secure personal data. In Egypt, Law 151 of 2020 sets a 72-hour
          deadline to report a breach to the Personal Data Protection Center. Confirm your duties with
          your compliance owner or counsel.
        </p>
        <Sources
          items={[
            { label: "u.ae, data protection laws", href: "https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws" },
            { label: "Egypt, Law 151 of 2020 (Arabic)", href: "https://mcit.gov.eg/Upcont/Documents/Reports%20and%20Documents_1232021000_Law_No_151_2020_Personal_Data_Protection.pdf" },
          ]}
        />
        <p>
          Looking at another sector? Return to <PageLink href="/industries">industries</PageLink>.
        </p>
      </Section>

      <FaqSection
        items={[
          {
            question: "Do small shops need PCI DSS?",
            answer: <p>Yes, it is meant for merchants of all sizes. Whether you must validate is decided by the payment brand, so ask your acquirer.</p>,
          },
          {
            question: "Can you remove a fake booking page?",
            answer: <p>We request its removal. The host, registrar or platform decides.</p>,
          },
          {
            question: "Do we need new hardware in each shop?",
            answer: <p>With Protect Micro, in the UAE and Egypt, the firewall is included, so there is no hardware for you to buy.</p>,
          },
        ]}
      />

      <ExposureCta title="Look at your shop or hotel from outside">
        <p>
          The report shows what an outsider can see about your business online: exposed services,
          leaked credentials and weak spots. There is no commitment.
        </p>
      </ExposureCta>
    </main>
  );
}
