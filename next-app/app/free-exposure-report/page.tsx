import Link from "next/link";
import {
  BulletList, CompareTable, FaqSection, PageJsonLd, PageLink, Section, StepList, pageMetadata, primaryButton,
} from "@/components/page";
import { ExposureReportForm } from "@/components/exposure/ExposureReportForm";
import { NEXT_STEPS } from "@/components/exposure/request";
import { ORG_ID, WEBSITE_ID, serviceJsonLd } from "@/lib/json-ld";
import { CALENDLY_LINK } from "@/lib/services-data";

const PATH = "/free-exposure-report";
const DESCRIPTION =
  "Leaked credentials, look-alike domains, exposed systems, email and website weak spots, with a score and fixes. You need only a domain name. Free.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Free Dark Web Scan & Exposure Report | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "Free dark web scan and exposure report",
  ogSubtitle: "What attackers can see about your company from the internet",
  category: "Exposure report",
});

const crumbs = [{ name: "Home", url: "/" }, { name: "Free exposure report", url: PATH }];

const data = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Free dark web scan and exposure report",
    description: DESCRIPTION,
    url: `https://www.purpleguard.io${PATH}`,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
  },
  serviceJsonLd({ name: "Free external exposure report", description: DESCRIPTION, url: PATH }),
];

export default function FreeExposureReportPage() {
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={data} />

      <header className="bg-[#0b0a12]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[#aaa4bc]">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">Free exposure report</li>
            </ol>
          </nav>
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_minmax(0,30rem)]">
            <div className="space-y-5 text-lg leading-relaxed text-[#d2cedd]">
              <p className="pg-eyebrow text-xs uppercase text-[#ad8ce6]">For companies</p>
              <h1 className="text-4xl font-bold text-white lg:text-5xl">
                Free dark web scan and external exposure report for your company
              </h1>
              <p>
                Our free dark web scan is part of a report on what attackers can see about your company from the
                internet. It is not an instant tool: you ask for it, we prepare it, and we show you the findings in a
                meeting.
              </p>
              <p>All we need to start is your domain name. It costs nothing and commits you to nothing.</p>
            </div>
            <ExposureReportForm />
          </div>
        </div>
      </header>

      <Section title="What the free exposure report shows" wide>
        <p>
          The report checks nine areas from outside your network. Each check either passes or becomes a finding, and an
          analyst reviews the results before we show them to you.
        </p>
        <CompareTable
          caption="What the free exposure report checks"
          head={["Area", "What we check", "Why it matters"]}
          rows={[
            ["Leaked credentials", "Work email addresses that appear with passwords in leaked collections, and logins captured by password-stealing malware", "A working username and password lets an attacker sign in as one of your people"],
            ["Dark web exposure", "Stolen login data that refers to your domain on underground forums and marketplaces", "It shows that access to your company may already be changing hands"],
            ["Look-alike domains", "Registered domains that resemble yours, and whether they are set up for email", "They can be used to send convincing email or to copy your login page"],
            ["Internet-facing systems", "Subdomains, open ports, admin pages and public cloud storage that match your name", "Each one gives an attacker somewhere to try a password or a known flaw"],
            ["Known vulnerabilities", "Software versions visible from outside, compared with published vulnerabilities and those known to be exploited", "Old software with a public flaw is an easy first step"],
            ["Email security", "SPF, DKIM and DMARC records, and mail server settings", "Weak settings make it easier to send email in your name"],
            ["Domain and DNS", "Domain lock, expiry date, DNSSEC and certificate authority records", "Whoever controls your domain controls your website and email"],
            ["Certificates and encryption", "Certificate validity, certificate chain and TLS settings", "Mistakes here break connections or weaken their protection"],
            ["Website security", "Security headers, and software details your site gives away", "Missing headers leave visitors open to attacks in the browser"],
          ]}
        />
        <p>
          <PageLink href="/services/digital-risk-protection/dark-web-monitoring">Dark web monitoring</PageLink> is the
          ongoing service that keeps watching for the first two.
        </p>
      </Section>

      <Section title="What you see in the report" tone="tint">
        <BulletList
          items={[
            <><strong>A score out of 100.</strong> One number and a risk rating for what is visible from outside, with a breakdown by area.</>,
            <><strong>Findings in order of severity.</strong> From critical down to information only, so you know where to start.</>,
            <><strong>An explanation of each finding.</strong> What it is, what we saw on your domain and what it could lead to.</>,
            <><strong>Steps to fix it.</strong> Practical actions, such as resetting an account, changing a DNS record or updating software.</>,
            <><strong>What passed.</strong> The checks that found nothing wrong, so you can see what is already in order.</>,
          ]}
        />
      </Section>

      <Section title="What your external attack surface looks like to an attacker">
        <p>
          An attacker starts with what is public. Our free external attack surface report starts from the same place:
          your domain name, and the systems that can be found from it. We do not log in to anything and we do not exploit
          anything. No access to your network and no installation are needed.
        </p>
        <p>That outside view has limits, and we would rather you knew them:</p>
        <BulletList
          items={[
            <><strong>It describes one moment.</strong> Systems change and new leaks appear, so a later report can differ.</>,
            <><strong>A vulnerability match is a lead.</strong> It rests on the software version we can see. Your team confirms whether the flaw is really there.</>,
            <><strong>Dark web data comes from other sources.</strong> We cannot verify every record, so treat it as something to check.</>,
            <><strong>Some systems stay hidden.</strong> If your site sits behind a content delivery network, we see the network and not the server behind it.</>,
          ]}
        />
        <p>
          Two things are outside this report. Watching your internet-facing assets over time is part of PurpleSentry
          Protect, our{" "}
          <PageLink href="/services/digital-risk-protection/attack-surface-management">attack surface management</PageLink>{" "}
          plan. Proving that a weakness can be exploited is{" "}
          <PageLink href="/services/penetration-testing">penetration testing</PageLink>, with an agreed scope.
        </p>
      </Section>

      <Section title="How the exposure assessment works" tone="tint">
        <p>An external exposure assessment from us runs in four steps.</p>
        <StepList steps={NEXT_STEPS} />
      </Section>

      <Section title="Is this a website security checker?" wide>
        <p>
          No. A website security checker looks at one site and answers on screen. Your website is one of nine areas in this
          report, and an analyst reviews the results before you see them.
        </p>
        <CompareTable
          caption="Our exposure report compared with free online checks"
          head={["Question", "Our exposure report", "Free online checks"]}
          rows={[
            ["What is looked at", "Your domain and what can be found from it", "Usually one website or one email address"],
            ["What you see", "Findings across nine areas, rated by severity", "Often old breaches that are already public"],
            ["Who reviews the results", "An analyst", "Nobody triages them for you"],
            ["What to do about it", "Steps to fix each finding", "Usually left to you"],
            ["How you receive them", "Explained in a meeting, with a copy to keep", "A screen or a list"],
          ]}
        />
      </Section>

      <Section title="What you can do with the findings">
        <p>Your team can work through the fixes without us. If you want help, a finding points to one of three jobs.</p>
        <BulletList
          items={[
            <><strong>Watch it.</strong> PurpleSentry keeps looking outside your network for new leaks and imitations.</>,
            <><strong>Prove it.</strong> PurpleVAPT, our penetration testing, shows whether a weakness can be used.</>,
            <><strong>Detect it.</strong> PurpleSOC, our <PageLink href="/services/managed-soc">managed SOC</PageLink>, turns findings into detection rules.</>,
          ]}
        />
        <p>We call this the Purple loop: we test what we monitor.</p>
      </Section>

      <FaqSection
        items={[
          { question: "Is it really free, and is there any commitment?", answer: <p>It is free, and there is no commitment.</p> },
          {
            question: "Do you need access to our systems or to install anything?",
            answer: <p>No. A domain name is enough.</p>,
          },
          {
            question: "Do we get a copy of the report?",
            answer: <p>Yes. We go through the findings with you in the meeting, and you get a copy to share with your team.</p>,
          },
          {
            question: "Will you send leaked passwords by email?",
            answer: <p>No. Passwords are masked, both in the meeting and in your copy of the report.</p>,
          },
          {
            question: "Is the report a penetration test?",
            answer: <p>No. It records what is visible from outside and exploits nothing. A penetration test tries to use the weaknesses, with your authorisation.</p>,
          },
          {
            question: "Does a good score mean we are secure?",
            answer: <p>No. The score covers only what can be seen from the internet on the day of the check. It says nothing about your internal network.</p>,
          },
          {
            question: "Can I ask for a report on another company?",
            answer: <p>No. You can ask only about a company you work for, or one that has authorised you. We decline other requests.</p>,
          },
          {
            question: "Is it legal to check the dark web for our company's data?",
            answer: (
              <p>
                What we do is look for data about your own company, at your request, after you confirm that you may ask.
                For what the law in your country requires, speak to your legal adviser.
              </p>
            ),
          },
          {
            question: "How often should we repeat it?",
            answer: <p>PurpleSOC customers receive one twice a year. If you want continuous watching, that is PurpleSentry.</p>,
          },
        ]}
      />

      <section className="bg-[#0b0a12]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-3xl font-bold text-white">Ready when you are</h2>
          <p className="mt-4 max-w-2xl text-lg text-[#d2cedd]">
            Send your domain with the form above. If you would rather talk first,{" "}
            <Link href="/contact" className="underline underline-offset-4">contact us</Link> or book a call.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#exposure-report-form" className={primaryButton}>Get a free exposure report</a>
            <a href={CALENDLY_LINK} target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-white/30 px-6 py-3 font-semibold text-white hover:bg-white/10">
              Book a discovery call
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
