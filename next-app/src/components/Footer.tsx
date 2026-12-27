"use client";

import Link from "next/link";
import Image from "next/image";
import { Linkedin, Phone, Mail } from "lucide-react";
import { markets, serviceGroups, type MenuItem } from "@/lib/site-menu";
import CookiePreferencesLink from "./CookiePreferencesLink";

const OFFICES = [
  { city: "Dubai", display: "+971 58 515 9666", tel: "+971585159666" },
  { city: "Cairo", display: "+20 101 229 0303", tel: "+201012290303" },
];

const COMPANY: MenuItem[] = [
  { name: "Services", href: "/services" },
  { name: "Solutions", href: "/solutions" },
  { name: "Pricing", href: "/pricing" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Blog", href: "/blog" },
  { name: "Events", href: "/events" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0b0a12] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-5 gap-12">
          {/* About */}
          <div className="lg:col-span-2">
            <Link href="/">
              <div className="mb-6 cursor-pointer">
                <Image
                  src="/logo.png"
                  alt="PurpleGuard"
                  width={160}
                  height={40}
                  className="h-10 w-auto brightness-0 invert"
                />
                <p className="text-sm text-purple-300 mt-2 font-medium">
                  Smarter Security. Stronger Defense.
                </p>
              </div>
            </Link>
            <p className="text-slate-400 mb-6 leading-relaxed">
              PurpleGuard is a managed security services provider (MSSP) for organisations in the UAE, Egypt and Saudi Arabia. We run managed SOC, penetration testing, digital risk protection and managed security infrastructure.
            </p>
            <div className="space-y-3 mb-6">
              {OFFICES.map((office) => (
                <div key={office.city} className="flex items-center gap-2 text-slate-400">
                  <Phone className="h-4 w-4 text-purple-400" aria-hidden="true" />
                  <span>
                    {office.city}:{" "}
                    <a href={`tel:${office.tel}`} className="whitespace-nowrap hover:text-white transition-colors">{office.display}</a>
                  </span>
                </div>
              ))}
              <div className="flex items-center gap-2 text-slate-400">
                <Mail className="h-4 w-4 text-purple-400" />
                <a href="mailto:hello@purpleguard.io" className="hover:text-white transition-colors">hello@purpleguard.io</a>
              </div>
            </div>
            <div className="flex space-x-4">
              <a href="https://www.linkedin.com/company/purpleguard" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-purple-600 hover:border-purple-600 transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-400 mb-6">Security services</h2>
            <ul className="space-y-3">
              {[...serviceGroups.slice(0, 3).flatMap((group) => group.items)].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="inline-flex min-h-6 items-center text-slate-400 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-400 mb-6">Managed infrastructure</h2>
            <ul className="space-y-3">
              {serviceGroups[3].items.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="inline-flex min-h-6 items-center text-slate-400 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-400 mb-6">Company</h2>
            <ul className="space-y-3 mb-8">
              {COMPANY.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="inline-flex min-h-6 items-center text-slate-400 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-400 mb-6">Where we work</h2>
            <ul className="space-y-3 mb-8">
              {markets.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="inline-flex min-h-6 items-center text-slate-400 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-slate-400 mb-6">Legal</h2>
            <ul className="space-y-3">
              <li><Link href="/privacy" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-slate-400 hover:text-white transition-colors">Terms of Service</Link></li>
              <li>
                <CookiePreferencesLink className="text-slate-400 hover:text-white transition-colors text-left">
                  Cookie Preferences
                </CookiePreferencesLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-slate-400 text-sm text-center md:text-left">
            © {currentYear} PurpleGuard. All rights reserved.{" "}
            <span className="whitespace-nowrap">
              A brand of{" "}
              <a href="https://www.mh-enterprise.com" target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-white transition-colors">MH-Enterprise</a>
            </span>
          </p>
          <div className="flex items-center space-x-6 text-sm text-slate-400 mt-4 md:mt-0">
            <span>Aligned to CIS, NIST and ISO 27001</span>
            <span>MITRE ATT&CK Operations</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
