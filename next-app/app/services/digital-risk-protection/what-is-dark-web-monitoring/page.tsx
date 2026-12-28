import Link from "next/link";
import {
  BulletList, CTA_HREF, CTA_LABEL, ExposureCta, FaqSection, GuideByline, PageHero, PageJsonLd, PageLink, Section,
  SourceLink, Timeline, guideJsonLd, pageMetadata, primaryButton, requirePublic,
} from "@/components/page";

const path = "/services/digital-risk-protection/what-is-dark-web-monitoring";
const description =
  "A plain definition of dark web monitoring, what it can and cannot find, whether it is legal, and what to do when you get an alert.";

export const metadata = pageMetadata({
  path,
  title: "What Is Dark Web Monitoring, and Is It Legal? | PurpleGuard",
  description,
  ogTitle: "What is dark web monitoring?",
  ogSubtitle: "How it works, its limits and the legal question",
  category: "Guide",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Digital risk protection", url: "/services/digital-risk-protection" },
  { name: "What is dark web monitoring?", url: path },
];

const DOJ = "https://www.justice.gov/criminal/criminal-ccips/page/file/1252341/download";
const CISA = "https://www.cisa.gov/stopransomware/ransomware-guide";
const h3 = "text-xl font-semibold text-slate-900";

export default function WhatIsDarkWebMonitoringPage() {
  requirePublic(path);
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[guideJsonLd({ path, headline: "What is dark web monitoring?", description })]}
      />
      <PageHero
        crumbs={crumbs}
        eyebrow="Guide"
        title="What is dark web monitoring?"
        cta={false}
        secondary={{ href: "/services/digital-risk-protection/dark-web-monitoring", label: "See the monitoring service" }}
      >
        <p>
          Dark web monitoring is a service that searches leaked credentials, infostealer logs, dark web sites, Telegram and
          ransomware leak sites for information about your organisation, such as its domain, brand names and executives. An
          analyst checks each match and alerts you, so you can act on it.
        </p>
      </PageHero>
      <GuideByline path={path} />

      <Section id="how-it-works" title="How dark web monitoring works" wide>
        <p className="max-w-3xl">
          The dark web means sites reached through networks such as Tor (see the US Department of Justice paper{" "}
          <SourceLink href={DOJ}>Legal Considerations when Gathering Online Cyber Threat Intelligence and Purchasing Data from Illicit Sources</SourceLink>, February
          2020). The same paper notes that some security firms monitor dark markets for their customers’ data as a service.
        </p>
        <Timeline
          steps={[
            { title: "Set what to look for", text: <p>Your domain, brand keywords, executives and IP ranges.</p> },
            { title: "Match against sources", text: <p>Leaked credentials, infostealer logs, and dark web, Telegram and leak-site mentions.</p> },
            { title: "Check the match", text: <p>An analyst triages it, to separate what concerns you from noise.</p> },
            { title: "Alert you", text: <p>You learn what was found and what to do next.</p> },
          ]}
        />
      </Section>

      <Section id="what-it-finds" title="What dark web monitoring can find" tone="tint">
        <BulletList
          items={[
            "Work email addresses and passwords in leaked data sets",
            "Logins captured in infostealer logs",
            "Mentions of your company, brands or executives on the dark web and Telegram",
            "Your organisation’s name on a ransomware or leak site",
            "Your IP addresses on blacklists",
          ]}
        />
        <p>
          Credentials matter because attackers collect them to use later (MITRE ATT&amp;CK{" "}
          <SourceLink href="https://attack.mitre.org/techniques/T1589/001/">T1589.001</SourceLink>).
        </p>
      </Section>

      <Section id="limits" title="What it cannot do">
        <p>
          Monitoring looks for information that has already got out, so it does not stop a leak. It cannot see closed places
          that nobody watching can reach, so a quiet report is not proof that nothing is exposed. It does not delete copies
          that have already been shared.
        </p>
        <p>Removal of leaked credentials is a separate service, and nobody can guarantee it.</p>
      </Section>

      <Section id="legality" title="Is dark web monitoring legal?" tone="tint">
        <p>
          It depends on what is done and where. The Department of Justice paper{" "}
          <SourceLink href={DOJ}>on gathering online threat intelligence</SourceLink> covers US federal criminal law only. It
          is not legal advice and does not cover other countries.
        </p>
        <p>
          Within those limits, it says that passively collecting openly posted forum content is unlikely in itself to be a
          federal crime. Using stolen credentials to enter a forum, or helping others commit a crime, creates legal risk. It
          recommends written rules of engagement and advice from legal counsel.
        </p>
        <p>
          The law differs from country to country, including between the UAE, Egypt and Saudi Arabia. This page is not legal
          advice: ask your counsel before you buy or run monitoring.
        </p>
        <h3 className={h3}>Questions to ask a provider</h3>
        <BulletList
          items={[
            "How do you access your sources?",
            "Do you buy stolen data?",
            "Who handles what you find?",
            "How is sensitive material shown to us?",
          ]}
        />
      </Section>

      <Section id="alert" title="What to do if you get a dark web alert" wide>
        <Timeline
          steps={[
            { title: "Reset the exposed credentials", text: <p>Change the password, and any other account where it was reused.</p> },
            {
              title: "Turn on multi-factor authentication",
              text: (
                <p>
                  This follows the compromised-credentials advice in the{" "}
                  <SourceLink href={CISA}>CISA #StopRansomware Guide</SourceLink>.
                </p>
              ),
            },
            { title: "Check sign-ins", text: <p>Look for sign-ins with that account that the owner does not recognise.</p> },
            { title: "Find the infected device", text: <p>If the source is an infostealer log, the device it came from needs cleaning, or the new password can be taken too.</p> },
          ]}
        />
        <p className="max-w-3xl">You can also check what else is visible from outside.</p>
        <p className="max-w-3xl">
          <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>
        </p>
      </Section>

      <Section id="who-needs-it" title="Who needs dark web monitoring?" tone="tint">
        <p>
          Any company whose staff sign in with work email has credentials worth protecting. It is a natural first step for
          small and mid-sized businesses, professional services firms and manufacturers.
        </p>
        <p>
          If you want it run for you, see our{" "}
          <PageLink href="/services/digital-risk-protection/dark-web-monitoring">dark web monitoring services</PageLink>. For
          wider cover, see <PageLink href="/services/digital-risk-protection">digital risk protection</PageLink>.
        </p>
      </Section>

      <FaqSection
        items={[
          {
            question: "Is it illegal to view the dark web?",
            answer: (
              <p>
                For browsing, the answer differs from one country to another. Viewing it as part of security monitoring is
                generally allowed when your organisation commissions a service provider to do it. The purpose there is to see
                whether your organisation&rsquo;s sensitive data is being traded for money, or sold to adversaries who could
                harm your security or reputation. This is not legal advice: ask your counsel about your country.
              </p>
            ),
          },
          {
            question: "Can I remove my information from the dark web?",
            answer: (
              <div className="space-y-4">
                <p>
                  It is possible, but it is not guaranteed, so do not rely on it. Some leaked credentials can be pursued, with
                  no guarantee, so change them whatever happens.
                </p>
                <p>
                  Some service providers, PurpleGuard among them, work with third-party organisations that assist with
                  takedown requests, such as a request to the host of a domain that is impersonating you. We advise you not to
                  try this on your own: use a specialised party for removal requests and takedowns.
                </p>
              </div>
            ),
          },
          {
            question: "Does dark web monitoring replace a SOC?",
            answer: (
              <p>
                No. Monitoring looks outside your network and a SOC watches inside it. Read{" "}
                <PageLink href="/services/managed-soc/what-is-a-soc">what a SOC does</PageLink>.
              </p>
            ),
          },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
