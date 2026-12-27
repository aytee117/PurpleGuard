import Link from "next/link";
import { CTA_HREF, CTA_LABEL, primaryButton, type Crumb } from "@/components/page";

export const HUB = "/services/managed-soc";

export function crumbsFor(name?: string, slug?: string): Crumb[] {
  const base: Crumb[] = [
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: "Managed SOC", url: HUB },
  ];
  return name && slug ? [...base, { name, url: `${HUB}/${slug}` }] : base;
}

/** The main call to action placed inside a section, with an optional softer step. */
export function InlineCta({ secondary }: { secondary?: { href: string; label: string } }) {
  return (
    <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
      <Link href={CTA_HREF} className={primaryButton}>{CTA_LABEL}</Link>
      {secondary && (
        <Link href={secondary.href} className="inline-flex min-h-11 items-center justify-center rounded-lg border border-[#d2cedd] bg-white px-6 py-3 text-base font-semibold text-[#6633cc] hover:bg-[#f6f4fa] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#ad8ce6]">
          {secondary.label}
        </Link>
      )}
    </div>
  );
}
