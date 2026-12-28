import {
  BulletList, CompareTable, ExposureCta, FaqSection, GuideByline, PageHero, PageJsonLd,
  PageLink, Section, guideJsonLd, pageMetadata, requirePublic,
} from "@/components/page";
import { InlineCta, crumbsFor } from "../_components";

const PATH = "/services/managed-soc/managed-soc-vs-in-house-soc";
const H1 = "Managed SOC vs in-house SOC";
const DESCRIPTION =
  "Compare coverage, staffing, control, data and effort, and see when a managed SOC, an in-house SOC or a mix of both makes sense.";

export const metadata = pageMetadata({
  path: PATH,
  title: "Managed SOC vs In-House SOC: How to Choose | PurpleGuard",
  description: DESCRIPTION,
  ogTitle: H1,
  ogSubtitle: "How to choose, and when to combine both",
  category: "Guide",
});

export default function ManagedVsInHouseSocPage() {
  requirePublic(PATH);
  const crumbs = crumbsFor("Managed or in-house SOC", "managed-soc-vs-in-house-soc");
  return (
    <main>
      <PageJsonLd crumbs={crumbs} data={[guideJsonLd({ path: PATH, headline: H1, description: DESCRIPTION })]} />
      <PageHero crumbs={crumbs} eyebrow="Guide" title={H1} cta={false} secondary={null}>
        <p>
          Managed SOC vs in-house SOC comes down to staffing. An in-house team suits an organisation that can staff and keep
          it, and a managed service suits one that cannot or would rather not. Larger organisations may
          run a dedicated SOC while smaller ones may use a third party.
        </p>
        <p>
          Regulations differ by sector and country, so first make sure that relying on a managed SOC service fits the
          compliance framework that applies to you.
        </p>
      </PageHero>
      <GuideByline path={PATH} />

      <Section title="Side-by-side comparison" wide>
        <p className="max-w-3xl">
          The same seven questions apply to both. Where a figure or package is named, it is PurpleGuard&rsquo;s own, not
          a rule for every provider. New to the term? Read{" "}
          <PageLink href="/services/managed-soc/what-is-a-soc">what a SOC does</PageLink>.
        </p>
        <CompareTable
          caption="In-house SOC and managed SOC compared"
          head={["Criterion", "In-house SOC", "Managed SOC"]}
          rows={[
            ["Hours covered", "Whatever you staff", "Depends on the package you buy"],
            ["People", "You hire analysts, responders and engineers", "The provider supplies them"],
            ["Control over response", "Full", "Set by contract, from guidance only to pre-authorised action"],
            ["Knowledge of the business", "Usually strongest", "Built during onboarding, and needs named contacts on your side"],
            ["Data location", "Your choice", "Ask the provider"],
            ["Time to start", "As long as hiring and tooling take", "For PurpleSOC, 10 to 20 business days for up to 500 users"],
            ["Responsibility", "Stays with you; write the roles down", "Stays with you; write the roles down"],
          ]}
        />
      </Section>

      <Section title="What does it take to run a SOC in-house?" tone="tint">
        <p>
          It takes people, tools and process: analysts and engineers, a platform to collect and search logs, and agreed
          ways to triage, escalate and report. The hard part is the clock. This is arithmetic, not a market statistic:
        </p>
        <p className="rounded-[14px] border border-[#d2cedd] bg-white p-5 font-semibold text-slate-900">
          168 hours in a week &divide; a 40-hour working week = 4.2 people for one seat
        </p>
        <p>That is before leave, sickness, training and handover, and it covers a single person on duty at a time.</p>
      </Section>

      <Section title="What do you give up, and keep, with a managed SOC?">
        <p>You give up some things:</p>
        <BulletList
          items={[
            "direct control over how and when work is done",
            "independence, because you now rely on the provider",
            "exclusive access, because a third party needs a way into your logs and sometimes your systems",
          ]}
        />
        <p>
          You keep the decisions your agreement reserves to you, knowledge of what is normal, the fixing of root causes
          and accountability for the risk.
        </p>
        <p>
          PurpleGuard defines a clear scope for autonomy and responsibility in the initial contract. That, along with an
          escalation matrix, sets the right controls for who has the authority to take action, and when. It also gives you
          control over when we should come back to you before taking action.
        </p>
      </Section>

      <Section title="When is an in-house SOC the better choice?" tone="tint">
        <p>Build your own if most of these are true:</p>
        <BulletList
          items={[
            "your organisation is large enough to keep each shift fully staffed",
            "you already have a security team with monitoring experience",
            "regulations bind you to keep the operations internal",
            "your systems are unusual enough that outside analysts would struggle to read them",
          ]}
        />
      </Section>

      <Section title="When is a managed SOC the better choice?">
        <p>Buy the service if most of these are true:</p>
        <BulletList
          items={[
            "nobody covers nights and weekends today",
            "you need monitoring soon",
            "auditors or customers ask for evidence that logs are reviewed",
            "hiring and keeping analysts is not realistic for you",
          ]}
        />
        <p>
          Check that the hours you need are staffed by people, then see{" "}
          <PageLink href="/services/managed-soc">our managed SOC</PageLink> and{" "}
          <PageLink href="/services/managed-soc/soc-as-a-service-cost">what drives SOC cost</PageLink>.
        </p>
        <InlineCta secondary={{ href: "/services/managed-soc/questionnaire", label: "SOC readiness questionnaire" }} />
      </Section>

      <Section title="Can you combine both?" tone="tint">
        <p>
          Yes. In a shared model your team keeps the decisions while the provider monitors. PurpleGuard offers shared
          operation, with the exact split agreed at scoping.
        </p>
      </Section>

      <Section title="Questions to ask before you sign">
        <BulletList
          items={[
            "Who watches at 2 a.m.: a person, or automation alone?",
            "Who may isolate a machine, and on whose approval?",
            "Where are our logs kept, and for how long?",
            "What do the reports contain, and how often do they arrive?",
            "How do we leave, and what happens to our data when we do?",
          ]}
        />
        <p>
          For the wider selection of a partner, see{" "}
          <PageLink href="/services/how-to-choose-an-mssp">how to choose a provider</PageLink>.
        </p>
      </Section>

      <FaqSection
        items={[
          {
            question: "Does outsourcing the SOC move the legal responsibility?",
            answer: <p>Do not assume so. Accountability for your risk stays with your organisation. Check the law and the regulator rules that apply to you.</p>,
          },
          {
            question: "Can we move from managed to in-house later?",
            answer: <p>Plan for it before you sign: ask whether you can export your logs and incident history, and in what form.</p>,
          },
          {
            question: "Can a managed SOC use our current tools?",
            answer: <p>If you want experts behind tools you already run, look at <PageLink href="/services/managed-soc/mdr">MDR for existing tools</PageLink>.</p>,
          },
        ]}
      />
      <ExposureCta />
    </main>
  );
}
