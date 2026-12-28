import Link from "next/link";
import {
  BulletList, CardGrid, CompareTable, CTA_HREF, CTA_LABEL, ExposureCta, FaqSection, GuideByline, GuideText,
  PageHero, PageJsonLd, PageLink, Section, SourceLink, Timeline,
  guideJsonLd, pageMetadata, primaryButton, requirePublic,
} from "@/components/page";

const PATH = "/services/managed-infrastructure/what-is-a-web-application-firewall";
const TITLE = "What Is a Web Application Firewall (WAF)? | PurpleGuard";
const DESCRIPTION =
  "A web application firewall filters requests to your website or API. How a WAF works, what it cannot do, the main types and when you need one.";
const HEADLINE = "What is a web application firewall (WAF)?";

export const metadata = pageMetadata({
  path: PATH,
  title: TITLE,
  description: DESCRIPTION,
  ogTitle: "What is a web application firewall?",
  ogSubtitle: "How a WAF works and when you need one",
  category: "Guide",
});

const CRUMBS = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Managed infrastructure", url: "/services/managed-infrastructure" },
  { name: "What is a WAF?", url: PATH },
];

export default function WhatIsWafPage() {
  requirePublic(PATH);
  return (
    <main>
      <PageJsonLd crumbs={CRUMBS} data={[guideJsonLd({ path: PATH, headline: HEADLINE, description: DESCRIPTION })]} />
      <PageHero crumbs={CRUMBS} eyebrow="Guide" title={HEADLINE} cta={false} secondary={null}>
        <p>
          A web application firewall (WAF) is a firewall for HTTP applications. It sits in front of a
          website or API, checks each web request against a set of rules, and allows, logs or blocks it.
          It protects the application from attacks that a network firewall is not built to read.
        </p>
      </PageHero>
      <GuideByline path={PATH} />

      <Section title="What is a WAF?">
        <p>
          OWASP, the open community for application security, describes a WAF as{" "}
          <SourceLink href="https://community.owasp.org/Web_Application_Firewall">an application firewall that applies rules to an HTTP conversation</SourceLink>.
          Ordinary proxies protect the people who browse. A WAF protects the server: one application,
          or a set of them.
        </p>
        <p>
          <SourceLink href="https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf">NIST SP 800-41 Revision 1</SourceLink>{" "}
          places web application firewalls in front of the web server, and treats them as quite
          different from traditional firewalls.
        </p>
      </Section>

      <Section title="How does a WAF work?" tone="tint" wide>
        <p className="max-w-3xl">
          A WAF can be thought of as a reverse proxy: a server that sits in front of your web servers, receives every
          request from visitors first, and passes it on to the right server.
        </p>
        <Timeline
          steps={[
            { title: "A request arrives", text: <p>A browser, an app or another system sends it to your web address.</p> },
            { title: "Rules are checked", text: <p>The WAF reads the content of the request, such as the address, parameters and form data.</p> },
            { title: "A decision is made", text: <p>The request is allowed, logged for review or blocked before it reaches the application.</p> },
          ]}
        />
        <p className="max-w-3xl">
          In detection mode the WAF records what it would stop but lets traffic through. In blocking mode
          it stops it. Teams usually test in detection mode first. We cover this in{" "}
          <PageLink href="/events/the-front-door-managed-waf-for-apps-apis">The Front Door</PageLink>, our
          session on managed WAF, in Arabic.
        </p>
      </Section>

      <Section title="What attacks does a WAF help stop?">
        <p>
          WAF rules generally cover common attacks such as SQL injection, where input is used to
          manipulate a database query, and cross-site scripting, where script is planted in pages that
          others view.
        </p>
        <p>
          Two public lists help you decide what to worry about: the{" "}
          <SourceLink href="https://top10.owasp.org/2025/">OWASP Top 10:2025</SourceLink> for web
          applications and the{" "}
          <SourceLink href="https://api-security.owasp.org/editions/2023/en/0x11-t10/">OWASP API Security Top 10 2023</SourceLink>{" "}
          for APIs.
        </p>
        <p>
          A WAF does not cover every item on them. Insecure design and broken access control, for
          example, are flaws in how the application decides things. A request that exploits them can look
          perfectly normal, so the fix belongs in the code.
        </p>
      </Section>

      <Section title="WAF or network firewall: what is the difference?" tone="tint" wide>
        <p className="max-w-3xl">
          A network firewall checks the connection. A WAF checks what the request asks the application to
          do. A valid, encrypted connection can still carry a request for every row in a customer table.
        </p>
        <CompareTable
          caption="Network firewall compared with web application firewall"
          head={["Question", "Network firewall", "Web application firewall"]}
          rows={[
            ["What it inspects", "Addresses, ports and connections", "HTTP requests and their content"],
            ["What it protects", "Networks and the systems on them", "Specific web applications and APIs"],
            ["Where it sits", "At the boundary between networks", "In front of the web server"],
          ]}
        />
        <p className="max-w-3xl">
          Some newer firewalls read applications too.
          <GuideText href="/services/managed-infrastructure/what-is-a-next-generation-firewall">
            {" "}Our guide to the <PageLink href="/services/managed-infrastructure/what-is-a-next-generation-firewall">next-generation firewall</PageLink> explains where the two meet.
          </GuideText>
        </p>
      </Section>

      <Section title="What types of WAF are there?" wide>
        <CardGrid
          cards={[
            { title: "Hardware appliance", text: "A device in your data centre. You, or a provider acting for you, maintain the hardware, software and rules." },
            { title: "Virtual appliance", text: "The WAF runs as a virtual machine on your own platform. You keep the platform healthy; someone still tends the rules." },
            { title: "Cloud service", text: "Offered as a service, with no hardware or virtual machine of your own. The provider runs the platform; the rules for your application still need care." },
          ]}
        />
        <p className="max-w-3xl">
          OWASP also notes that a WAF can take the form of a server plugin or filter. If you want one
          designed and installed, see our{" "}
          <PageLink href="/services/security-implementation#waf-implementation">WAF implementation</PageLink> project.
        </p>
        <p>
          <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>
        </p>
      </Section>

      <Section title="Does your organisation need a WAF?" tone="tint">
        <p>Consider one if you run any of these:</p>
        <BulletList
          items={[
            "a public application that holds customer or business data",
            "APIs that partners or mobile apps call",
            "login pages",
            "payment pages",
          ]}
        />
        <p>
          Know what it will not do. It does not fix vulnerable code and it does not replace security
          testing. Tuning is ongoing work: OWASP warns that customising a WAF can take significant effort,
          and the rules must be maintained as the application changes.
        </p>
        <p>
          If you would rather not carry that work, see our{" "}
          <PageLink href="/services/managed-infrastructure/managed-waf">managed WAF</PageLink> service.
        </p>
      </Section>

      <FaqSection
        items={[
          { question: "Can a WAF block real users?", answer: <p>Yes. A rule can mistake a genuine request for an attack. Testing in detection mode and tuning before and after blocking reduce this.</p> },
          { question: "Does a WAF protect APIs?", answer: <p>It can inspect API requests and stop many attacks in them. It cannot know whether a signed-in user should see a particular record unless the application enforces that itself.</p> },
          {
            question: "Does a WAF replace penetration testing?",
            answer: (
              <p>
                No. <PageLink href="/services/penetration-testing/what-is-penetration-testing">Penetration testing</PageLink>{" "}
                looks for weaknesses, including ones a rule would never see. A WAF filters traffic while you fix them.
              </p>
            ),
          },
          {
            question: "What is a rule set?",
            answer: (
              <p>
                It is the collection of rules a WAF applies. A public example is the{" "}
                <SourceLink href="https://coreruleset.org/">OWASP CRS</SourceLink>, a set of generic attack
                detection rules for ModSecurity and compatible web application firewalls.
              </p>
            ),
          },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
