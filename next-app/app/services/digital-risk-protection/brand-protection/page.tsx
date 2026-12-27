import {
  ExposureCta, FaqSection, PageHero, PageJsonLd, PageLink, Section, SourceLink, StepList, pageMetadata,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";
import { isPublic } from "@/lib/site-routes";

const path = "/services/digital-risk-protection/brand-protection";
const description =
  "We find and request takedown of look-alike domains, phishing sites, fake profiles and apps that use your name. Fraud and impersonation only.";

export const metadata = pageMetadata({
  path,
  title: "Brand Protection Services and Takedowns | PurpleGuard",
  description,
  ogTitle: "Brand protection services",
  ogSubtitle: "PurpleSentry Brand",
  category: "PurpleSentry",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Digital risk protection", url: "/services/digital-risk-protection" },
  { name: "Brand protection", url: path },
];

const h3 = "text-xl font-semibold text-slate-900";
const tel = "inline-flex min-h-11 items-center font-medium text-[#6633cc] underline underline-offset-4";

export default function BrandProtectionPage() {
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[serviceJsonLd({ name: "Brand protection", description, url: path, category: "Brand protection" })]}
      />
      <PageHero crumbs={crumbs} eyebrow="Sentry Brand" title="Brand protection services: PurpleSentry Brand">
        <p>
          Our brand protection services deal with online fraud and impersonation in your name: look-alike domains, phishing
          sites, fake profiles and fake apps. We find them, check them and ask for them to be taken down. Trademark law and
          counterfeit goods are out of scope.
        </p>
        <p>The free external exposure report already shows registered look-alike domains and whether they are set up for email.</p>
      </PageHero>

      <Section id="what-we-look-for" title="What Sentry Brand looks for">
        <h3 className={h3}>Look-alike domain monitoring</h3>
        <p>
          A look-alike domain resembles yours, through swapped or similar-looking characters or a different ending. Attackers
          register them to pass as you in email and on the web (MITRE ATT&amp;CK{" "}
          <SourceLink href="https://attack.mitre.org/techniques/T1583/001/">T1583.001</SourceLink>). Look-alike domain
          monitoring watches for these registrations. Spoofing of your own domain is a different problem, handled by{" "}
          <PageLink href="/services/managed-infrastructure/email-security">email security</PageLink>.
        </p>
        <h3 className={h3}>Social media impersonation</h3>
        <p>
          Social media impersonation covers fake company pages and accounts posing as your executives. Attackers create
          accounts that imitate real people (MITRE ATT&amp;CK{" "}
          <SourceLink href="https://attack.mitre.org/techniques/T1585/001/">T1585.001</SourceLink>), so tell us whose names
          belong in scope.
        </p>
        <h3 className={h3}>Fake mobile apps</h3>
        <p>We look for apps that pose as yours and could collect your customers’ logins or payments.</p>
        <h3 className={h3}>Everything in Sentry Watch</h3>
        <p>
          Brand also includes our{" "}
          <PageLink href="/services/digital-risk-protection/dark-web-monitoring">dark web monitoring service</PageLink>.
        </p>
      </Section>

      <Section id="takedown" title="Phishing site takedown: how it works" tone="tint">
        <StepList
          steps={[
            { title: "Detect", text: <p>A suspicious domain, site, profile or app is found.</p> },
            { title: "Confirm", text: <p>An analyst checks that it is fraud or impersonation, and alerts you with next steps.</p> },
            { title: "Request removal", text: <p>For a phishing site takedown, we ask the party that can act to remove it.</p> },
            { title: "Check the result", text: <p>We confirm whether it has gone.</p> },
            { title: "Report", text: <p>You see what was found and what happened to it.</p> },
          ]}
        />
        <h3 className={h3}>What we take down, and what we don’t</h3>
        <p>Fraud and impersonation only. We never act against criticism, reviews or news.</p>
        <h3 className={h3}>When a takedown is not enough</h3>
        <p>
          Hosts, registrars and platforms decide whether to remove something, so we promise neither the outcome nor the timing.
          ICANN states that <SourceLink href="https://www.icann.org/resources/pages/phishing-2013-05-03-en">phishing complaints are outside its scope</SourceLink>,
          and that most trademark-based domain disputes are resolved by{" "}
          <SourceLink href="https://www.icann.org/resources/pages/help/dndr/udrp-en">agreement, court action or arbitration</SourceLink>{" "}
          under its dispute policy (UDRP). That legal route is work for your counsel, not part of this service.
        </p>
      </Section>

      <Section id="who-needs-it" title="Which businesses need brand protection?">
        <p>
          It fits businesses whose customers pay, book or sign in online under their name: banks, fintechs, microfinance
          companies, insurers, hospitals, airlines, hotels and retailers.
        </p>
        <p>
          Two examples of the pattern, not of any client: a fake booking page that takes a guest’s card details, or a fake
          lender app that asks for an applicant’s documents.
        </p>
        {isPublic("/industries/financial-services") && (
          <p>
            See <PageLink href="/industries/financial-services">security for financial services</PageLink>.
          </p>
        )}
        {isPublic("/industries/retail-hospitality") && (
          <p>
            See <PageLink href="/industries/retail-hospitality">security for retail and hospitality</PageLink>.
          </p>
        )}
      </Section>

      <Section id="countries" title="Brand protection in the UAE, Egypt and Saudi Arabia" tone="tint">
        <p>
          In all three markets, our analysts who read Arabic content and Telegram work on your findings. Trademark
          registration and counterfeit goods are not part of the service in any of them.
        </p>
        <h3 className={h3}>Brand protection in the UAE</h3>
        <p>
          Scoping and reviews run through our Dubai office, the home of PurpleGuard FZCO.{" "}
          <a href="tel:+971585159666" className={tel}>+971 58 515 9666</a>
        </p>
        <h3 className={h3}>Brand protection in Egypt</h3>
        <p>
          Our Cairo office is your contact for scoping the service.{" "}
          <a href="tel:+201012290303" className={tel}>+20 101 229 0303</a>
        </p>
        <h3 className={h3}>Brand protection in Saudi Arabia</h3>
        <p>
          We serve the Kingdom remotely, without a local office, so scoping and reviews happen online with our team.
        </p>
      </Section>

      <FaqSection
        items={[
          {
            question: "What are brand protection services?",
            answer: <p>In the sense used here: finding online fraud and impersonation that uses your name, and asking for it to be removed.</p>,
          },
          {
            question: "How long does a takedown take?",
            answer: <p>It depends on the host, registrar or platform that has to act, so we give no figure.</p>,
          },
          {
            question: "Can you remove a bad review or a critical article?",
            answer: <p>No.</p>,
          },
          {
            question: "Can you act against a fake profile of our CEO?",
            answer: <p>Yes. Executive impersonation is in scope. The platform decides on removal.</p>,
          },
          {
            question: "Do you register trademarks?",
            answer: (
              <p>
                No. To see what this plan includes beside the others,{" "}
                <PageLink href="/services/digital-risk-protection">compare the PurpleSentry plans</PageLink>. If your concern is
                exposed systems, see{" "}
                <PageLink href="/services/digital-risk-protection/attack-surface-management">attack surface management</PageLink>.
              </p>
            ),
          },
        ]}
      />
      <ExposureCta title="See who is using your name">
        <p>
          The free external exposure report needs only a domain name. It lists registered domains that resemble yours and
          shows which are set up for email. Fake profiles and fake apps are not part of it: Sentry Brand covers those. We go
          through the report in a 30-minute meeting, with no commitment.
        </p>
      </ExposureCta>
    </main>
  );
}
