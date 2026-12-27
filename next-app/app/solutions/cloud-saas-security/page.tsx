import {
  CompareTable, ExposureCta, FaqSection, PageHero, PageJsonLd, PageLink, Section, SourceLink, StepList, pageMetadata,
} from "@/components/page";
import { serviceJsonLd } from "@/lib/json-ld";

const path = "/solutions/cloud-saas-security";
const description =
  "Sign-in, email, data and monitoring for work that runs on Microsoft 365 and SaaS apps, and the services that cover each.";

export const metadata = pageMetadata({
  path,
  title: "Cloud Security Services for Microsoft 365 | PurpleGuard",
  description,
  ogTitle: "Cloud security services",
  ogSubtitle: "For Microsoft 365 and SaaS",
  category: "Solutions",
});

const crumbs = [
  { name: "Home", url: "/" },
  { name: "Solutions", url: "/solutions" },
  { name: "Cloud and SaaS security", url: path },
];

const MS_SHARED = "https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility";
const h3 = "text-xl font-semibold text-slate-900";

export default function CloudSaasSecurityPage() {
  return (
    <main>
      <PageJsonLd
        crumbs={crumbs}
        data={[serviceJsonLd({ name: "Cloud security", description, url: path, category: "Cloud security" })]}
      />
      <PageHero crumbs={crumbs} eyebrow="Cloud and SaaS" title="Cloud security services for Microsoft 365 and SaaS">
        <p>
          Our cloud security services protect the parts of cloud work that remain yours: email, sign-ins, data and the logs
          that show what happened. We start with Microsoft 365, then look at access to your other cloud apps and at weak
          settings.
        </p>
      </PageHero>

      <Section id="shared-responsibility" title="What you secure and what your cloud provider secures" wide>
        <p className="max-w-3xl">
          A provider secures its platform, not everything you do on it. This follows Microsoft Learn,{" "}
          <SourceLink href={MS_SHARED}>Shared responsibility in the cloud</SourceLink>; Amazon Web Services draws the same kind
          of line in its{" "}
          <SourceLink href="https://aws.amazon.com/compliance/shared-responsibility-model/">Shared Responsibility Model</SourceLink>.
        </p>
        <CompareTable
          caption="Cloud responsibilities, based on Microsoft Learn"
          head={["What needs securing", "Who secures it"]}
          rows={[
            ["Your data", "You, in every type of deployment"],
            ["The devices that connect", "You"],
            ["User accounts", "You"],
            ["Access controls such as multi-factor authentication and conditional access", "You implement and manage them"],
            ["Physical datacentres, network and hosts in a cloud service", "The provider"],
          ]}
        />
      </Section>

      <Section id="microsoft-365" title="Microsoft 365 security" tone="tint">
        <p>Microsoft 365 security has four parts that need someone to look after them.</p>
        <h3 className={h3}>Email</h3>
        <p>
          A gateway, impersonation and account-takeover detection, removal of messages after delivery and a plan for enforcing
          DMARC. See <PageLink href="/services/managed-infrastructure/email-security">email security services</PageLink>.
        </p>
        <h3 className={h3}>Sign-ins</h3>
        <p>
          Multi-factor and single sign-on, conditional access and regular access reviews. See{" "}
          <PageLink href="/services/managed-infrastructure/identity-access-management">identity and access management</PageLink>.
        </p>
        <h3 className={h3}>Data</h3>
        <p>
          Microsoft 365 backup and archiving, so that deleted or damaged data can be brought back. See{" "}
          <PageLink href="/services/managed-infrastructure/backup-disaster-recovery">backup and disaster recovery</PageLink>.
        </p>
        <h3 className={h3}>Monitoring</h3>
        <p>
          Microsoft 365 audit logs, email-security alerts and Entra ID sign-ins can feed PurpleSOC, where analysts work on what
          they show. See our <PageLink href="/services/managed-soc">managed SOC</PageLink>.
        </p>
      </Section>

      <Section id="saas" title="SaaS security beyond Microsoft 365">
        <p>
          SaaS security is about who can reach your software-as-a-service apps, from which device, and what they can do there.
        </p>
        <p>
          For access, we offer managed <PageLink href="/services/managed-infrastructure/sase-ztna">SASE and ZTNA</PageLink>:
          access is granted by identity and device condition, not because someone is on a particular network. This controls the
          route into an app. It is not monitoring of everything that happens inside each one.
        </p>
      </Section>

      <Section id="check-setup" title="Checking your cloud set-up" tone="tint">
        <p>
          Weak settings are found by looking for them. A configuration review against CIS benchmarks is one of our{" "}
          <PageLink href="/services/penetration-testing#configuration-review">PurpleVAPT test types</PageLink>. For services
          exposed to the internet,{" "}
          <PageLink href="/services/digital-risk-protection/attack-surface-management">attack surface management</PageLink> in
          Sentry Protect keeps watch.
        </p>
        <p>
          As a public reference, CISA’s{" "}
          <SourceLink href="https://www.cisa.gov/resources-tools/services/secure-cloud-business-applications-scuba-project">Secure Cloud Business Applications (SCuBA) project</SourceLink>{" "}
          publishes secure configuration baselines for Microsoft 365 and Google Workspace.
        </p>
      </Section>

      <Section id="where-to-start" title="Where to start">
        <StepList
          steps={[
            { title: "Email fraud is the worry", text: <p>Begin with <PageLink href="/services/managed-infrastructure/email-security">email security</PageLink>.</p> },
            { title: "Sign-ins are shared or weak", text: <p>Begin with <PageLink href="/services/managed-infrastructure/identity-access-management">identity</PageLink>.</p> },
            { title: "Nobody reads the logs", text: <p>Begin with the <PageLink href="/services/managed-soc">managed SOC</PageLink>.</p> },
            { title: "You don’t know what is exposed", text: <p>Begin with the <PageLink href="/free-exposure-report">free external exposure report</PageLink>.</p> },
          ]}
        />
      </Section>

      <FaqSection
        items={[
          {
            question: "What are cloud security services?",
            answer: <p>Services that protect the accounts, data, devices and settings you remain responsible for when you use cloud platforms and apps.</p>,
          },
          {
            question: "Does Microsoft already back up our data?",
            answer: (
              <p>
                Microsoft keeps redundant copies of OneDrive, SharePoint and Exchange data against physical disasters, and offers{" "}
                <SourceLink href="https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview">Microsoft 365 Backup</SourceLink>{" "}
                as a separate pay-as-you-go service. Do not assume your restore needs are covered until you have checked what is
                switched on.
              </p>
            ),
          },
        ]}
      />
      <ExposureCta title="Start with what is visible">
        <p>
          The free external exposure report needs only a domain name. It looks for public cloud storage that matches your name,
          exposed systems, leaked credentials and look-alike domains. We go through it in a 30-minute meeting and recommend a
          plan, with no commitment.
        </p>
      </ExposureCta>
    </main>
  );
}
