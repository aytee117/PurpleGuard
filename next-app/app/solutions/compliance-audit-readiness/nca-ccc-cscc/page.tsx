import {
  BulletList, CompareTable, ExposureCta, FaqSection, GuideByline, PageHero, PageJsonLd, PageLink,
  Section, guideJsonLd, pageMetadata, requirePublic,
} from "@/components/page";
import { H3, Sources, hubCrumbs } from "../_components/guide-parts";

const path = "/solutions/compliance-audit-readiness/nca-ccc-cscc";
const title = "NCA CCC and CSCC Controls Explained | PurpleGuard";
const description =
  "Saudi cloud controls (CCC-2:2024) against critical systems controls (CSCC-2:2026): who each binds and what each adds to ECC.";
const headline = "NCA Cloud Cybersecurity Controls (CCC) and Critical Systems Cybersecurity Controls (CSCC)";

export const metadata = pageMetadata({
  path, title, description,
  ogTitle: "NCA CCC and CSCC explained", ogSubtitle: "Cloud and critical systems", category: "Guide",
});

export default function NcaCccCsccGuide() {
  requirePublic(path);
  const crumbs = hubCrumbs("NCA CCC and CSCC", path);
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path, headline, description })]} />
      <PageHero crumbs={crumbs} eyebrow="Saudi Arabia" title={headline}>
        <p>
          The CCC sets rules for cloud services. The CSCC sets rules for critical systems. Both are issued by the
          National Cybersecurity Authority and both extend the{" "}
          <PageLink href="/solutions/compliance-audit-readiness/nca-ecc">Essential Cybersecurity Controls</PageLink>.
        </p>
      </PageHero>
      <GuideByline path={path} />

      <Section title="CCC or CSCC: which one applies to you?" wide>
        <p className="max-w-3xl">
          You may need one, both or neither. Both expect continuous compliance with ECC as the base.
        </p>
        <CompareTable
          caption="CCC and CSCC side by side"
          head={["Question", "CCC", "CSCC"]}
          rows={[
            ["What it protects", "Cloud computing services", "Critical systems"],
            ["Who it binds", "Cloud service providers that serve in-scope tenants, and in-scope tenants", "National entities that own or operate critical systems"],
            ["Current version", "CCC-2:2024", "CSCC-2:2026"],
            ["Size", "4 domains, 24 subdomains. Providers: 37 main controls, 94 subcontrols. Tenants: 18 and 26", "4 domains, 21 subdomains, 32 main controls, 73 subcontrols"],
            ["Relation to ECC", "Extends ECC", "Extends ECC"],
          ]}
        />
      </Section>

      <Section id="ccc" title="NCA CCC: the Cloud Cybersecurity Controls" tone="tint">
        <p>
          NCA CCC is the cloud extension to ECC. CCC-2:2024 replaced CCC-1:2020. It binds cloud service providers that
          serve in-scope tenants, and the tenants themselves: government agencies, their companies and private operators
          of Critical National Infrastructure that use, or plan to use, cloud services.
        </p>
        <H3>What cloud tenants must do under CCC</H3>
        <p>For a tenant, the CCC subcontrols add cloud work on top of ECC. Examples:</p>
        <BulletList items={[
          "Multi-factor authentication for privileged cloud users (2-2-T-1-4).",
          "Assess and fix cloud vulnerabilities at least once every three months (2-9-T-1-1).",
          "Collect login and security event logs on assets related to cloud services (2-11-T-1-1).",
          "Monitor all activated security logs on the tenant’s cloud services (2-11-T-1-2).",
          "Have an exit strategy that securely disposes of data when the provider contract ends (2-6-T-1-1).",
        ]} />
        <p>
          Remember that managed monitoring of cloud logs is still subject to ECC 4-1-3-2 on where monitoring centres
          sit. To protect the platforms themselves, see{" "}
          <PageLink href="/solutions/cloud-saas-security">cloud and SaaS security</PageLink>.
        </p>
        <H3>Does CCC still require data inside the Kingdom?</H3>
        <p>
          CCC-2:2024 removed the two subcontrols that required providers to deliver cloud services from inside the
          Kingdom. Data localisation now sits with the National Data Management Office, and entities are told to refer
          to that office first. Do not read the removal as permission to host abroad.
        </p>
      </Section>

      <Section id="cscc" title="NCA CSCC: the Critical Systems Cybersecurity Controls" wide>
        <p className="max-w-3xl">
          NCA CSCC sets the minimum extra requirements for critical systems. CSCC-2:2026 replaced CSCC-1:2019. It binds
          government bodies, their affiliates and private entities that own or operate critical systems. A system is
          classed as critical against the criteria published through the NCA’s Haseen portal.
        </p>
        <p className="max-w-3xl text-base text-slate-600">
          The current text we used is in Arabic. The points below are our own translation, so check them against the
          original.
        </p>
        <H3>The CSCC requirements that change your operations</H3>
        <CompareTable
          caption="CSCC-2:2026 requirements that affect day-to-day operations"
          head={["Area", "Rule", "Control"]}
          rows={[
            ["Remote access", "No remote access from outside the Kingdom", "2-2-1-1"],
            ["Vulnerability fixes", "Monthly on external, internet-connected critical systems; every three months on internal ones", "2-9-1-2"],
            ["Penetration testing", "At least every six months", "2-10-2"],
            ["Log monitoring", "Around the clock", "2-11-1-4"],
            ["Log retention", "At least 18 months", "2-11-2"],
            ["Independent review", "At least once every three years", "1-4-2"],
          ]}
        />
        <p className="max-w-3xl">
          Teams that use the CSCC controls as a checklist should plan for the testing and review cycles first. They are
          the ones that need budget and dates.
        </p>
        <H3>Outsourcing and hosting for critical systems</H3>
        <div className="max-w-3xl">
          <BulletList items={[
            "Outsourcing and managed services on critical systems go through national companies and entities, under the relevant rules (4-1-1-2).",
            "Outsourcing and managed service companies, and their staff working on critical systems, are security vetted (4-1-1-1).",
            "Critical systems are hosted in the entity’s own data centre, at the National Information Center or in a sovereign cloud (4-2-1-1).",
          ]} />
        </div>
      </Section>

      <Section title="What this means when you choose a provider" tone="tint">
        <p>
          PurpleGuard has no office in Saudi Arabia. We do not offer monitoring or managed services for systems under
          the CSCC, and we do not offer remote monitoring as aligned to ECC 4-1-3-2.
        </p>
        <p>Two services can still be relevant:</p>
        <BulletList items={[
          <><PageLink key="s" href="/services/digital-risk-protection">Digital risk protection</PageLink> watches external risks with nothing installed in your environment.</>,
          <>For cloud tenants outside CSCC scope, penetration testing can support your vulnerability evidence.</>,
        ]} />
        <p>
          See how we work with clients in <PageLink href="/locations/saudi-arabia">PurpleGuard in Saudi Arabia</PageLink>.
        </p>
      </Section>

      <FaqSection items={[
        {
          question: "What is the difference between ECC, CCC and CSCC?",
          answer: <p>ECC is the base. CCC extends it for cloud computing. CSCC extends it for critical systems.</p>,
        },
        {
          question: "Is CSCC-1:2019 still current?",
          answer: <p>No. The NCA page for these controls now carries CSCC-2:2026.</p>,
        },
      ]} />

      <Sources items={[
        { title: "Cloud Cybersecurity Controls, CCC-2:2024 (English)", detail: "National Cybersecurity Authority.", href: "https://cdn.nca.gov.sa/api/files/public/upload/6d5408a3-d8e6-4e96-963b-2c7198e5b7c2_CCC-2-2024-EN-.pdf" },
        { title: "NCA page for the Cloud Cybersecurity Controls", detail: "Page dated 31 July 2025.", href: "https://nca.gov.sa/en/regulatory-documents/controls-list/ccc/" },
        { title: "Critical Systems Cybersecurity Controls, CSCC-2:2026 (Arabic)", detail: "National Cybersecurity Authority. CSCC points on this page are our own translation.", href: "https://cdn.nca.gov.sa/api/public/cms/files/14828b9c-c1d5-4c6c-9b06-b6564f3ed17a_CSCC---2-2026-AR-.pdf" },
        { title: "NCA page for the Critical Systems Cybersecurity Controls (Arabic)", detail: "Page last modified 29 October 2026.", href: "https://nca.gov.sa/ar/regulatory-documents/controls-list/cscc/" },
      ]} />

      <ExposureCta title="See your external exposure">
        <p>
          The free external exposure report shows exposed services and leaked credentials that are visible from the
          internet. It does not measure your status under the CCC or the CSCC.
        </p>
      </ExposureCta>
    </main>
  );
}
