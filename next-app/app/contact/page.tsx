import {
  BulletList, ExposureCta, OfficeCards, PageHero, PageJsonLd, PageLink, Section, pageMetadata,
} from "@/components/page";
import { ORG_ID, WEBSITE_ID } from "@/lib/json-ld";
import { CALENDLY_LINK } from "@/lib/services-data";

const PATH = "/contact";
const DESCRIPTION =
  "Call PurpleGuard in Dubai on +971 58 515 9666 or in Cairo on +20 101 229 0303, or email hello@purpleguard.io.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Contact PurpleGuard: Dubai and Cairo",
  description: DESCRIPTION,
  ogTitle: "Contact PurpleGuard",
  ogSubtitle: "Dubai and Cairo",
  category: "Contact",
});

const crumbs = [{ name: "Home", url: "/" }, { name: "Contact", url: PATH }];

const contactPage = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact PurpleGuard",
  description: DESCRIPTION,
  url: `https://www.purpleguard.io${PATH}`,
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": ORG_ID },
};

const link = "inline-flex min-h-11 items-center font-semibold text-white underline underline-offset-4";

export default function ContactPage() {
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[contactPage]} />
      <PageHero crumbs={crumbs} eyebrow="Contact" title="Contact PurpleGuard"
        secondary={{ href: CALENDLY_LINK, label: "Book a discovery call" }}>
        <p>PurpleGuard provides managed security services from Dubai and Cairo. To contact PurpleGuard, call or write:</p>
        <ul>
          <li><a href="mailto:hello@purpleguard.io" className={link}>hello@purpleguard.io</a></li>
          <li>Dubai: <a href="tel:+971585159666" className={link}>+971 58 515 9666</a></li>
          <li>Cairo: <a href="tel:+201012290303" className={link}>+20 101 229 0303</a></li>
        </ul>
      </PageHero>

      <Section title="PurpleGuard contact numbers" wide>
        <p className="max-w-3xl">
          There is a Purple Guard contact number for each office. Call the Dubai number from the
          United Arab Emirates and the Cairo number from Egypt.
        </p>
        <OfficeCards saudi={false} />
        <h3 className="text-xl font-semibold text-slate-900">Saudi Arabia</h3>
        <p className="max-w-3xl">
          We serve Saudi Arabia remotely and have no office there. Please use the Dubai number,{" "}
          <a href="tel:+971585159666" className="font-medium text-[#6633cc] underline underline-offset-4">+971 58 515 9666</a>.
        </p>
      </Section>

      <Section title="Choose how to reach us" tone="tint">
        <BulletList
          items={[
            <><strong>A free exposure report:</strong> <PageLink href="/free-exposure-report">get a free exposure report</PageLink>.</>,
            <><strong>A sales conversation:</strong> <a href={CALENDLY_LINK} target="_blank" rel="noopener noreferrer" className="font-medium text-[#6633cc] underline underline-offset-4">book a discovery call</a>.</>,
            <><strong>A quick question:</strong> <a href="https://wa.me/971585159666" target="_blank" rel="noopener noreferrer" className="font-medium text-[#6633cc] underline underline-offset-4">message us on WhatsApp</a> at +971 58 515 9666.</>,
            <><strong>Anything else:</strong> <a href="mailto:hello@purpleguard.io" className="font-medium text-[#6633cc] underline underline-offset-4">email hello@purpleguard.io</a>.</>,
          ]}
        />
        <p>
          More about us: <PageLink href="/about">about PurpleGuard</PageLink>,{" "}
          <PageLink href="/locations/uae">PurpleGuard in the UAE</PageLink>,{" "}
          <PageLink href="/locations/egypt">PurpleGuard in Egypt</PageLink> and{" "}
          <PageLink href="/locations/saudi-arabia">services for Saudi Arabia</PageLink>. How we handle what you send is in
          our <PageLink href="/privacy">privacy policy</PageLink>.
        </p>
      </Section>

      <Section title="If you are a customer with an incident">
        <p>
          Use the escalation contacts agreed with you at onboarding. They are the fastest route to the people who know
          your environment.
        </p>
      </Section>

      <ExposureCta />
    </main>
  );
}
