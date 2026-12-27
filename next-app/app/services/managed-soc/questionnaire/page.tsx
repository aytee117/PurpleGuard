import localFont from "next/font/local";
import { ExposureCta, PageHero, PageJsonLd, PageLink, Section, pageMetadata } from "@/components/page";
import { crumbsFor } from "../_components";
import QuestionnaireClient from "./QuestionnaireClient";
import "./questionnaire.css";

const PATH = "/services/managed-soc/questionnaire";
const DESCRIPTION =
  "Answer a few questions on sites, devices and log retention and see your indicative SOC sizing: log volume, events per second and storage.";

const syne = localFont({ src: "../../../../src/fonts/syne.woff2", weight: "400 700", display: "swap", variable: "--font-syne" });
const dmSans = localFont({ src: "../../../../src/fonts/dm-sans.woff2", weight: "400 500", display: "swap", variable: "--font-dm-sans" });
const dmMono = localFont({ src: "../../../../src/fonts/dm-mono.woff2", weight: "500", display: "swap", variable: "--font-dm-mono" });

export const metadata = pageMetadata({
  path: PATH,
  title: "SOC Readiness Questionnaire: Scope Your SOC | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: "SOC readiness questionnaire",
  ogSubtitle: "Your indicative SOC sizing in about 5 minutes",
  category: "PurpleSOC",
});

export default function QuestionnairePage() {
  const crumbs = crumbsFor("SOC readiness questionnaire", "questionnaire");
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[{ "@context": "https://schema.org", "@type": "WebPage", name: "SOC readiness questionnaire", description: DESCRIPTION, url: `https://www.purpleguard.io${PATH}` }]}
      />
      <PageHero crumbs={crumbs} eyebrow="Size your SOC" title="SOC readiness questionnaire" cta={false} secondary={null}>
        <p>
          This SOC readiness questionnaire takes about 5 minutes and returns an indicative sizing: log volume, events
          per second, storage and a suggested operating model. Have ready your number of sites, the devices at each and
          how long you need to keep logs.
        </p>
      </PageHero>

      <div className={`${syne.variable} ${dmSans.variable} ${dmMono.variable}`}>
        <QuestionnaireClient />
      </div>

      <Section title="What happens after you finish">
        <p>
          Nothing is sent automatically. If you choose to send your sizing, your mail app opens with the answers
          addressed to us, and our team reads them and comes back to you to scope the service. The sizing is indicative
          and is validated at onboarding. To see how the service is put together, read about the{" "}
          <PageLink href="/services/managed-soc#packages">PurpleSOC packages</PageLink> or{" "}
          <PageLink href="/services/managed-soc/soc-as-a-service-cost">what drives SOC cost</PageLink>.
        </p>
      </Section>
      <ExposureCta />
    </main>
  );
}
