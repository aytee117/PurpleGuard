import type { ReactNode } from "react";
import Link from "next/link";
import {
  CTA_HREF, CTA_LABEL, CompareTable, PageLink, Section, SourceLink, primaryButton,
} from "@/components/page";

export const HUB = "/solutions/compliance-audit-readiness";

export const hubCrumbs = (name: string, path: string) => [
  { name: "Home", url: "/" },
  { name: "Solutions", url: "/solutions" },
  { name: "Compliance and audit readiness", url: HUB },
  { name, url: path },
];

export function H3({ id, children }: { id?: string; children: ReactNode }) {
  return <h3 id={id} className="scroll-mt-20 pt-3 text-xl font-semibold text-slate-900">{children}</h3>;
}

/** The exposure report button, for use under a table inside a section. */
export function InlineCta({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-3xl rounded-[14px] border border-[#d2cedd] bg-white p-6">
      <p>{children}</p>
      <Link href={CTA_HREF} className={`mt-4 ${primaryButton}`}>{CTA_LABEL}</Link>
    </div>
  );
}

/** Requirement, service and deliverable, always labelled as our own reading. */
export function SupportTable({
  caption, head = ["Requirement", "Service", "What you receive"], rows, reviewedBy,
}: {
  caption: string; head?: string[]; rows: ReactNode[][]; reviewedBy: string;
}) {
  return (
    <>
      <p className="max-w-3xl text-base text-slate-600">
        This mapping is PurpleGuard’s own reading of the text. {reviewedBy.startsWith("No ") ? `${reviewedBy} has reviewed it.` : `${reviewedBy} has not reviewed it.`}
      </p>
      <CompareTable caption={caption} head={head} rows={rows} />
    </>
  );
}

export type SourceItem = { title: string; detail: string; href?: string };

/** Documents behind the guide, with their versions and the date we checked them. */
export function Sources({
  items, limits = "Our services can support your work. They do not certify you, and this guide is not legal advice.",
}: { items: SourceItem[]; limits?: string }) {
  return (
    <Section id="sources" title="Sources and limits of this guide">
      <ul className="list-disc space-y-3 pl-6 text-base marker:text-[#6633cc]">
        {items.map((item) => (
          <li key={item.title} className="break-words">
            {item.href ? <SourceLink href={item.href}>{item.title}</SourceLink> : item.title}. {item.detail}
          </li>
        ))}
      </ul>
      <p className="text-base">
        Sources last checked <time dateTime="2026-12-27">27 December 2026</time>. Check for a newer version before you act.
      </p>
      <p className="text-base">
        {limits} Confirm what
        applies to you with your compliance owner or counsel. See{" "}
        <PageLink href={HUB}>compliance and audit readiness</PageLink> for the other frameworks we cover.
      </p>
    </Section>
  );
}
