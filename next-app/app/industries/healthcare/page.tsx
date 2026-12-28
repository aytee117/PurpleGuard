import {
  CompareTable, ExposureCta, FaqSection, GuideByline, GuideText, PageHero, PageJsonLd, PageLink, Section,
  guideJsonLd, pageMetadata, requirePublic,
} from "@/components/page";
import { Sources } from "../_components/Sources";

const PATH = "/industries/healthcare";
const H1 = "Healthcare cybersecurity";
const DESCRIPTION =
  "Patient data, medical devices and portals, the health data rules in the UAE and Egypt, and first steps for clinics and hospitals.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Healthcare Cybersecurity, Hospitals & Clinics | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: H1,
  ogSubtitle: "Where hospitals and clinics are exposed, and what to protect first",
  category: "Industries",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Industries", url: "/industries" },
  { name: "Healthcare", url: PATH },
];

export default function HealthcarePage() {
  requirePublic(PATH);
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path: PATH, headline: H1, description: DESCRIPTION })]} />
      <PageHero crumbs={crumbs} eyebrow="Healthcare" title={H1}>
        <p>
          Healthcare cybersecurity protects systems that cannot simply stop for the day. A leaked
          medical history cannot be changed like a password, and devices that serve patients sit on the
          same network as office computers. Hospitals, clinic groups and laboratories therefore have
          to decide what to protect first.
        </p>
      </PageHero>
      <GuideByline path={PATH} />

      <Section title="Hospital cybersecurity: four places to look first" wide>
        <p className="max-w-3xl">
          Hospital cybersecurity begins where outsiders, devices and partners touch patient
          information.
        </p>
        <CompareTable
          caption="Four places a hospital is exposed"
          head={["Place", "What goes wrong", "First control"]}
          rows={[
            [
              "Patient portals and booking sites",
              "They face the internet and hold personal data.",
              <>
                <PageLink href="/services/penetration-testing">Penetration testing</PageLink>, a web
                application firewall and{" "}
                <PageLink href="/services/digital-risk-protection/attack-surface-management">attack surface management</PageLink>.
              </>,
            ],
            [
              "Connected medical devices",
              "They share the network and are easy to leave off the asset list.",
              "List each device and who may use it. What we can cover on them is agreed at scoping.",
            ],
            [
              "Staff accounts and email",
              "Shared shifts and leaked passwords make it hard to know who signed in.",
              "Identity management, email security and monitoring for leaked credentials.",
            ],
            [
              "Suppliers",
              "Laboratories, insurers and software vendors have access to your systems or data.",
              "Security terms in contracts, a right to audit and regular reviews of access.",
            ],
          ]}
        />
      </Section>

      <ExposureCta title="See what patients and attackers can both see">
        <p>
          Your portals and booking pages are public by design. The free external exposure report shows
          what else is visible from the internet, including exposed services and leaked credentials.
        </p>
      </ExposureCta>

      <Section title="What the rules say about health data" tone="tint" wide>
        <p className="max-w-3xl">
          The law that binds you depends on where you treat patients and who regulates you.
        </p>
        <CompareTable
          caption="Health data rules by country"
          head={["Country", "Document", "What it covers"]}
          rows={[
            [
              "United Arab Emirates",
              "Federal Law No. 2 of 2019",
              "The use of information and communication technology in health fields, free zones included.",
            ],
            [
              "Abu Dhabi",
              <PageLink key="a" href="/solutions/compliance-audit-readiness/adhics">ADHICS</PageLink>,
              "Healthcare entities and services regulated by the Department of Health.",
            ],
            [
              "UAE, critical services",
              "Critical Information Infrastructure Protection Policy",
              "Its health sector lists medical services and laboratories.",
            ],
            [
              "Egypt",
              "Personal Data Protection Law 151 of 2020",
              "Data on mental, physical or genetic health is sensitive personal data. Handling it needs a licence from the Personal Data Protection Center and, unless the law allows otherwise, written explicit consent (articles 1 and 12). A breach is reported to the Center within 72 hours (article 7).",
            ],
            [
              "Saudi Arabia, government hospitals and private hospitals that are critical national infrastructure",
              <PageLink key="e" href="/solutions/compliance-audit-readiness/nca-ecc">NCA Essential Cybersecurity Controls</PageLink>,
              "The controls cover government agencies and private operators of critical national infrastructure.",
            ],
          ]}
        />
        <p className="max-w-3xl">
          For Egypt’s wider rules, see{" "}
          <PageLink href="/solutions/compliance-audit-readiness/egypt-cybersecurity-regulations">Egypt’s cybersecurity regulations</PageLink>.
          This is a summary, not legal advice.
        </p>
        <Sources
          items={[
            { label: "UAE data protection laws", href: "https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws" },
            { label: "UAE Critical Information Infrastructure Protection Policy", href: "https://assets.u.ae/api/public/content/b0c409a3e65f45859963ab11b28ef62d?v=18865572" },
            { label: "NCA, Essential Cybersecurity Controls", href: "https://nca.gov.sa/en/regulatory-documents/controls-list/ecc/" },
            { label: "Egypt, Law 151 of 2020 (Arabic)", href: "https://mcit.gov.eg/Upcont/Documents/Reports%20and%20Documents_1232021000_Law_No_151_2020_Personal_Data_Protection.pdf" },
          ]}
        />
      </Section>

      <Section title="Ransomware in a hospital: decide before it happens">
        <p>
          Agree these points while the wards are calm. Clinical decisions stay with the hospital
          throughout.
        </p>
        <ul className="list-disc space-y-2 pl-6 marker:text-[#6633cc]">
          <li>
            Who approves isolating a device or server. With PurpleSOC Endpoint, you approve actions on
            critical servers.
          </li>
          <li>
            Who answers at night. PurpleSOC has 24/7 analysts in the Sentinel package only. Detect has
            analysts in business hours and an on-call engineer.
          </li>
          <li>
            Where the clean copies are. Keep backups offline or immutable, and test that they restore.
            We set this up as an implementation project.
          </li>
        </ul>
        <p>
          The wider plan is on our <PageLink href="/solutions/ransomware-defense">ransomware defense</PageLink> page.
        </p>
      </Section>

      <Section title="Where to start, by size" tone="tint" wide>
        <CompareTable
          caption="Starting point by size of provider"
          head={["You are", "Start with", "Why"]}
          rows={[
            [
              "A single clinic in the UAE or Egypt",
              <PageLink key="s" href="/services/managed-infrastructure/small-office-security">Small-office security bundle (Protect Micro)</PageLink>,
              "A managed firewall and protection for 5 devices, run by our engineers.",
            ],
            [
              "A hospital",
              <>
                <PageLink href="/services/managed-soc">Managed SOC</PageLink>,{" "}
                <PageLink href="/services/managed-soc/managed-edr">managed EDR</PageLink> and a yearly
                penetration test
              </>,
              "Someone watches the network and the devices staff use, and the test shows what can be exploited.",
            ],
            [
              "A group with patient portals",
              "PurpleSentry Protect",
              "It monitors internet-facing assets and assesses the attack surface twice a year.",
            ],
          ]}
        />
        <p className="max-w-3xl">
          Hospitals can also use PurpleSentry Brand to catch sites and accounts that pose as them. For
          Saudi government hospitals, and private ones that are critical national infrastructure, note that ECC-2:2024 control 4-1-3-2 requires monitoring centres
          that work by remote access to be fully located in Saudi Arabia. We do not offer our
          monitoring as meeting those controls.
        </p>
        <p className="max-w-3xl">
          Looking at another sector? Return to <PageLink href="/industries">industries</PageLink>.
        </p>
      </Section>

      <FaqSection
        items={[
          {
            question: "Can you help with ADHICS?",
            answer: (
              <p>
                We help you prepare.
                <GuideText href="/solutions/compliance-audit-readiness/adhics">
                  {" "}Read <PageLink href="/solutions/compliance-audit-readiness/adhics">how to prepare for ADHICS</PageLink>.
                </GuideText>
              </p>
            ),
          },
          {
            question: "Will testing interrupt care?",
            answer: (
              <p>
                Testing is authorised and controlled, and proofs of concept are reversible. We agree
                timing with you at scoping. No honest tester can promise zero impact, so name the
                systems that need extra care.
              </p>
            ),
          },
        ]}
      />

      <ExposureCta title="Start with what is visible from the internet">
        <p>
          The free external exposure report needs your domain name only. It does not require access to
          your clinical systems.
        </p>
      </ExposureCta>
    </main>
  );
}
