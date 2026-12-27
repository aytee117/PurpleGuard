import Link from "next/link";
import {
  BulletList, ExposureCta, FaqSection, PageHero, PageJsonLd, PageLink, Section, SourceLink, StepList, pageMetadata,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";
import { isPublic } from "@/lib/site-routes";

const path = "/services/digital-risk-protection/dark-web-monitoring";
const description =
  "Analysts who read Arabic watch dark web, Telegram and leak sites for your leaked credentials. No installation. Start with a free exposure report.";

export const metadata = pageMetadata({
  path,
  title: "Dark Web Monitoring Services: Sentry Watch | PurpleGuard",
  description,
  ogTitle: "Dark web monitoring services",
  ogSubtitle: "PurpleSentry Watch",
  category: "PurpleSentry",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/services" },
  { name: "Digital risk protection", url: "/services/digital-risk-protection" },
  { name: "Dark web monitoring", url: path },
];

const guidePath = "/services/digital-risk-protection/what-is-dark-web-monitoring";
const h3 = "text-xl font-semibold text-slate-900";
const tel = "inline-flex min-h-11 items-center font-medium text-[#6633cc] underline underline-offset-4";

export default function DarkWebMonitoringPage() {
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[serviceJsonLd({ name: "Dark web monitoring", description, url: path, category: "Dark web monitoring" })]}
      />
      <PageHero crumbs={crumbs} eyebrow="Sentry Watch" title="Dark web monitoring services: PurpleSentry Watch">
        <p>
          Our dark web monitoring services watch for your company’s leaked credentials and for mentions of you on the dark
          web, Telegram and ransomware leak sites. When something appears, an analyst checks it and tells you what to do. See
          what is already out there.
        </p>
        {isPublic(guidePath) && (
          <p>
            New to the subject? Read <Link href={guidePath} className="underline underline-offset-4 hover:text-white">what dark web monitoring is</Link>.
          </p>
        )}
      </PageHero>

      <Section id="what-we-monitor" title="What Sentry Watch monitors">
        <BulletList
          items={[
            "Leaked credentials",
            "Infostealer logs",
            "Dark web, Telegram and leak-site mentions",
            "IP blacklist checks",
          ]}
        />
        <p>The scope is your domain, your brand keywords, your executives and your IP ranges.</p>
        <h3 className={h3}>Leaked credentials monitoring</h3>
        <p>
          A leaked credential is a company login that has reached people who should not have it, for example an email address
          and password in a leaked data set or in the log of a device infected by an infostealer.
        </p>
        <p>
          It matters because attackers collect credentials (MITRE ATT&amp;CK{" "}
          <SourceLink href="https://attack.mitre.org/techniques/T1589/001/">T1589.001</SourceLink>) and then sign in with them,
          including through VPNs, as a valid user (<SourceLink href="https://attack.mitre.org/techniques/T1078/">T1078</SourceLink>).
          The <SourceLink href="https://www.cisa.gov/stopransomware/ransomware-guide">CISA #StopRansomware Guide</SourceLink>{" "}
          treats compromised credentials as a way in and recommends services that monitor the dark web for them.
        </p>
        <p>
          When you get an alert, reset the password, turn on multi-factor sign-in and check recent sign-ins for that account.
        </p>
        <h3 className={h3}>Telegram monitoring</h3>
        <p>
          Watching dark web sites alone would miss part of the picture, so Telegram monitoring is included in Watch. We look
          for mentions of your domain, brands and executives. Our local analysts read Arabic content as well as English.
        </p>
      </Section>

      <Section id="when-we-find-something" title="What happens when we find something" tone="tint">
        <StepList
          steps={[
            { title: "An analyst checks it", text: <p>Each finding is triaged before you hear about it.</p> },
            { title: "You get an alert", text: <p>It says what was found and what to do next.</p> },
            {
              title: "We show you sensitive details in a meeting",
              text: <p>Specific leaked passwords are shown masked, in a meeting. We never send them by email or chat.</p>,
            },
            { title: "Leadership gets a report", text: <p>Executive reporting keeps the wider picture in view.</p> },
          ]}
        />
        <p>Removal of leaked credentials from criminal markets is a separate add-on, with no promised result.</p>
      </Section>

      <Section id="getting-started" title="What you need to get started">
        <p>
          A domain name and the keywords you want watched. There are no agents and nothing to install, and monitoring is live
          within days.
        </p>
      </Section>

      <Section id="countries" title="Dark web monitoring in the UAE, Egypt and Saudi Arabia" tone="tint">
        <h3 className={h3}>Dark web monitoring in the UAE</h3>
        <p>
          You deal with our Dubai team. PurpleGuard FZCO is based in the Dubai Silicon Oasis free zone. Call{" "}
          <a href="tel:+971585159666" className={tel}>+971 58 515 9666</a>, or read about{" "}
          <PageLink href="/locations/uae">PurpleGuard in the UAE</PageLink>.
        </p>
        <h3 className={h3}>Dark web monitoring in Egypt</h3>
        <p>
          Our dark web monitoring counted 50 Egyptian organisations posted on ransomware and leak sites from January to
          November 2026. For more on the country, see the{" "}
          <PageLink href="/reports/egypt-threat-report-2026">Egypt 2026 threat report</PageLink>.
        </p>
        <p>
          Our Cairo office is on{" "}
          <a href="tel:+201012290303" className={tel}>+20 101 229 0303</a>. See{" "}
          <PageLink href="/locations/egypt">PurpleGuard in Egypt</PageLink>.
        </p>
        <h3 className={h3}>Dark web monitoring in Saudi Arabia</h3>
        <p>
          We serve Saudi organisations remotely and have no office in the Kingdom. Analysts who read Arabic handle your
          findings. See <PageLink href="/locations/saudi-arabia">PurpleGuard in Saudi Arabia</PageLink>.
        </p>
      </Section>

      <Section id="monitoring-or-scan" title="Dark web monitoring or a free scan?">
        <p>
          The free external exposure report is a one-off outside view, and it needs only a domain name. It includes a dark
          web scan for leaked credentials and stolen logins linked to that domain. Sentry Watch is
          ongoing: it keeps looking, and an analyst triages what turns up. Take the report to see where you stand today, and
          Watch if you want to hear about what appears later.
        </p>
      </Section>

      <FaqSection
        items={[
          {
            question: "Can you remove our data from the dark web?",
            answer: <p>Removal of leaked credentials is available as an add-on. We do not promise a result, and copies may already have been shared.</p>,
          },
          {
            question: "How much does dark web monitoring cost?",
            answer: <p>It depends on the number of domains, keywords, executives and IP ranges, and on the plan you choose.</p>,
          },
          {
            question: "Is it legal for you to do this?",
            answer: (
              <p>
                The law differs by country and method, so ask your counsel before you buy.
                {isPublic(guidePath) && (
                  <>
                    {" "}Read more on <PageLink href={`${guidePath}#legality`}>whether dark web monitoring is legal</PageLink>.
                  </>
                )}
              </p>
            ),
          },
          {
            question: "What if we also find fake sites using our name?",
            answer: (
              <p>
                That is covered by Sentry Brand. See{" "}
                <PageLink href="/services/digital-risk-protection/brand-protection">brand protection</PageLink>, or compare the{" "}
                <PageLink href="/services/digital-risk-protection">digital risk protection plans</PageLink>.
              </p>
            ),
          },
        ]}
      />
      <ExposureCta title="See what is already out there">
        <p>
          The free external exposure report shows work accounts found in leaked collections, logins captured by
          password-stealing malware and stolen data that refers to your domain, with passwords masked. It needs only a domain
          name. We go through it in a 30-minute meeting and recommend a plan, with no commitment.
        </p>
      </ExposureCta>
    </main>
  );
}
