"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { resources, serviceGroups, solutions, type MenuItem } from "@/lib/site-menu";

const CTA = { label: "Get a free exposure report", href: "/free-exposure-report" };
const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6633cc]";
const topLink = `inline-flex h-16 items-center gap-1 rounded px-3 text-sm font-medium text-slate-700 transition-colors hover:text-[#6633cc] ${focusRing}`;
const ctaClass = `inline-flex min-h-11 items-center justify-center rounded-lg bg-[#6633cc] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#5528ad] ${focusRing}`;

const plainItems: MenuItem[] = [
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

/** Opens on hover, and on keyboard focus of the top link or anything inside. */
function Dropdown({ label, href, wide, children }: { label: string; href: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={`group ${wide ? "" : "relative"}`}>
      <Link href={href} className={topLink}>
        {label}
        <ChevronDown aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
      </Link>
      <div className={`invisible absolute top-full z-50 opacity-0 transition-opacity duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 ${wide ? "inset-x-0 mx-auto w-[min(1100px,calc(100vw-2rem))]" : "left-0 w-80"}`}>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xl">{children}</div>
      </div>
    </div>
  );
}

function PanelLink({ item }: { item: MenuItem }) {
  return (
    <Link href={item.href} className={`block rounded-lg px-3 py-2 text-sm hover:bg-[#f3eefc] ${focusRing}`}>
      <span className="font-medium text-slate-900">{item.name}</span>
      {item.tagline && <span className="block text-xs text-slate-500">{item.tagline}</span>}
    </Link>
  );
}

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const drawerLink = (item: MenuItem) => (
    <Link key={item.name} href={item.href} onClick={close}
      className={`flex min-h-11 items-center rounded-lg px-3 text-base text-slate-700 hover:bg-[#f3eefc] ${focusRing}`}>
      {item.name}
    </Link>
  );

  const drawerGroup = (name: string, items: MenuItem[]) => (
    <details key={name} className="group/d border-b border-slate-200">
      <summary className={`flex min-h-12 cursor-pointer list-none items-center justify-between rounded px-3 text-base font-semibold text-slate-900 [&::-webkit-details-marker]:hidden ${focusRing}`}>
        {name}
        <ChevronDown aria-hidden="true" className="h-4 w-4 transition-transform group-open/d:rotate-180" />
      </summary>
      <div className="pb-3">{items.map(drawerLink)}</div>
    </details>
  );

  return (
    <nav aria-label="Main" className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className={`rounded ${focusRing}`}>
          <Image src="/logo.png" alt="PurpleGuard" width={160} height={48} priority className="h-12 w-auto" />
        </Link>

        <div className="hidden items-center lg:flex">
          <Dropdown label="Services" href="/services" wide>
            <div className="grid grid-cols-4 gap-4">
              {serviceGroups.map((group) => (
                <div key={group.name}>
                  <p className="pg-eyebrow mb-1 px-3 text-[11px] uppercase text-[#6633cc]">{group.name}</p>
                  {group.items.map((item) => <PanelLink key={item.name} item={item} />)}
                </div>
              ))}
            </div>
          </Dropdown>
          <Dropdown label="Solutions" href="/solutions">
            {solutions.map((item) => <PanelLink key={item.name} item={item} />)}
          </Dropdown>
          <Dropdown label="Resources" href="/blog">
            {resources.map((item) => <PanelLink key={item.name} item={item} />)}
          </Dropdown>
          {plainItems.map((item) => (
            <Link key={item.name} href={item.href} className={topLink}>{item.name}</Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link href={CTA.href} className={`hidden sm:inline-flex ${ctaClass}`}>{CTA.label}</Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger aria-label="Open menu"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 lg:hidden ${focusRing}`}>
              <Menu aria-hidden="true" className="h-6 w-6" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(22rem,100vw)] max-w-[100vw] overflow-y-auto bg-white">
              <SheetTitle>Menu</SheetTitle>
              <SheetDescription className="sr-only">Site pages</SheetDescription>
              <div className="mt-4">
                {drawerLink({ name: "All services", href: "/services" })}
                {serviceGroups.map((group) => drawerGroup(group.name, group.items))}
                {drawerGroup("Solutions", [{ name: "All solutions", href: "/solutions" }, ...solutions])}
                {drawerGroup("Resources", resources)}
                {plainItems.map(drawerLink)}
                <Link href={CTA.href} onClick={close} className={`mt-4 w-full ${ctaClass}`}>{CTA.label}</Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
