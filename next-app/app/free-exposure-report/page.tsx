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
  "We check exposed services, leaked credentials, look-alike domains and weak spots. You need only a domain name. Free, with no commitment.";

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

      <Section title="What the free exposure report shows">
        <p>The free exposure report covers four kinds of finding.</p>
        <BulletList
          items={[
            <><strong>Exposed services.</strong> Systems that answer from the internet give an attacker somewhere to try a password or a known flaw.</>,
            <><strong>Leaked credentials.</strong> A working username and password lets an attacker sign in as one of your people.</>,
            <><strong>Look-alike domains.</strong> A domain that resembles yours can be used to send convincing email or to copy your login page.</>,
            <><strong>Weak spots.</strong> Anything visible from outside that makes the first step of an attack easier.</>,
          ]}
        />
        <p>
          <PageLink href="/services/digital-risk-protection/dark-web-monitoring">Dark web monitoring</PageLink> is the
          ongoing service that keeps watching for the second of these.
        </p>
      </Section>

      <Section title="What your external attack surface looks like to an attacker" tone="tint">
        <p>
          An attacker starts with what is public. In a free external attack surface report we look at the services your
          organisation exposes to the internet and the weak spots visible on them. No access to your network and no
          installation are needed.
        </p>
        <p>
          Two things are outside this report. Watching your internet-facing assets over time is part of PurpleSentry
          Protect, our{" "}
          <PageLink href="/services/digital-risk-protection/attack-surface-management">attack surface management</PageLink>{" "}
          plan. Proving that a weakness can be exploited is{" "}
          <PageLink href="/services/penetration-testing">penetration testing</PageLink>, with an agreed scope.
        </p>
      </Section>

      <Section title="How the exposure assessment works">
        <p>An external exposure assessment from us runs in four steps.</p>
        <StepList steps={NEXT_STEPS} />
      </Section>

      <Section title="Is this a website security checker?" tone="tint" wide>
        <p>
          No. A website security checker looks at one site and answers on screen. This report looks at your company and
          is read by a person before you see it.
        </p>
        <CompareTable
          caption="Our exposure report compared with free online checks"
          head={["Question", "Our exposure report", "Free online checks"]}
          rows={[
            ["What is looked at", "Your company, from your domain", "Usually one website or one email address"],
            ["What you see", "Current findings for your organisation", "Often old breaches that are already public"],
            ["Who reads the results", "An analyst", "Nobody triages them for you"],
            ["How you receive them", "Explained in a meeting", "A screen or a list"],
          ]}
        />
      </Section>

      <Section title="What you can do with the findings">
        <p>Each finding points to one of three jobs, and you choose who does it.</p>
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
            question: "Will you send leaked passwords by email?",
            answer: <p>No. We show findings in the meeting, with passwords masked.</p>,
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
