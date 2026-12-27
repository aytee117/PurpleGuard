"use client";

import { useState } from "react";
import Link from "next/link";
import { Calendar, ChevronLeft, ChevronRight, FileText, Mail } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ReportHeroReticle } from "@/components/reports/ReportHeroReticle";
import { CTA_HREF, CTA_LABEL } from "@/components/page";
import { CALENDLY_LINK } from "@/lib/services-data";

const REPORT_URL = "/reports/egypt-threat-report-2026";

// Phones: fill the space below the sticky nav. Wider screens use fixed heights.
const SLIDE_HEIGHT = "min-h-[calc(100dvh-130px)] sm:min-h-[620px] lg:min-h-[560px]";
const SLIDE_COUNT = 2;
const TRANSITION_MS = 500;

// A slide that is off screen is also out of the tab order.
const offScreen = (hidden: boolean) => (hidden ? ({ inert: "" } as object) : {});

export function HomeHeroCarousel() {
  // The visitor changes slides; nothing rotates on its own.
  const [current, setCurrent] = useState(0);

  return (
    <section className="relative bg-[#0b0a12] overflow-hidden" aria-label="PurpleGuard highlights">
      <div
        className="flex motion-reduce:!transition-none"
        style={{
          transform: `translateX(-${current * 100}%)`,
          transition: `transform ${TRANSITION_MS}ms ease-in-out`,
        }}
      >
        {/* SLIDE 1 — main hero */}
        <div {...offScreen(current !== 0)} className={`relative flex min-w-0 shrink-0 grow-0 basis-full items-center ${SLIDE_HEIGHT}`}>
          <div
            className="absolute inset-0 opacity-100"
            aria-hidden="true"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage: "radial-gradient(ellipse 80% 70% at 50% 0%, #000 40%, transparent 100%)",
              WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 0%, #000 40%, transparent 100%)",
            }}
          />
          <div
            className="absolute -top-44 left-1/2 -translate-x-1/2 w-[760px] h-[520px] rounded-full blur-3xl"
            aria-hidden="true"
            style={{ background: "radial-gradient(circle, rgba(102,51,204,0.42), transparent 62%)" }}
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 lg:py-24 w-full">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className="bg-purple-500/15 text-purple-200 border-purple-400/40 mb-3 sm:mb-6">
                UAE · Egypt · Saudi Arabia
              </Badge>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-3 sm:mb-6 tracking-tight">
                Managed security services provider for detection, testing and monitoring
              </h1>
              <p className="text-base sm:text-xl text-slate-300 mb-4 sm:mb-6 leading-relaxed">
                PurpleGuard (often written Purple Guard) is the managed security services brand of MH-Enterprise. We run
                security operations, endpoint protection, external risk monitoring, penetration testing and security
                controls from our offices in Dubai and Cairo, for organisations in the UAE, Egypt and Saudi Arabia.
              </p>
              <p className="pg-eyebrow mb-5 text-xs uppercase text-[#ad8ce6]">Smarter Security. Stronger Defense.</p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <Link href={CTA_HREF}>
                  <Button size="lg" className="min-h-11 w-full px-8">{CTA_LABEL}</Button>
                </Link>
                <a href={CALENDLY_LINK} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="min-h-11 w-full border-white/30 text-white bg-white/5 hover:bg-white/10 hover:text-white px-8">
                    <Calendar className="h-5 w-5 mr-2" />
                    Book a discovery call
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* SLIDE 2 — Egypt Threat Intel Report teaser */}
        <div {...offScreen(current !== 1)} className={`relative flex min-w-0 shrink-0 grow-0 basis-full items-center ${SLIDE_HEIGHT}`}>
          <ReportHeroReticle />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 lg:py-24 w-full">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5 mb-3 sm:mb-5">
                <span className="pg-eyebrow text-[11.5px] font-medium text-[#b9a3f0]">
                  THREAT INTELLIGENCE · EGYPT · 2026
                </span>
                <Badge className="border-purple-400/40 bg-purple-500/20 text-purple-200">Coming early 2027</Badge>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-3 sm:mb-6 tracking-tight">
                The Egypt threat landscape, <span className="text-[#b9a3f0]">documented.</span>
              </h2>
              <p className="max-w-[52ch] text-base sm:text-xl md:text-2xl text-slate-300 mb-4 sm:mb-8 leading-relaxed">
                Ransomware, breaches, data leaks and dark-web activity targeting Egyptian organizations in 2026 — plus profiles of the adversary groups behind them.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link href={REPORT_URL}>
                  <Button size="lg" className="px-8">
                    <FileText className="h-5 w-5 mr-2" />
                    More about the report
                  </Button>
                </Link>
                <Link href={`${REPORT_URL}#report-form`}>
                  <Button size="lg" variant="outline" className="border-white/30 text-white bg-white/5 hover:bg-white/10 hover:text-white px-8">
                    <Mail className="h-5 w-5 mr-2" />
                    Join the waitlist
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls sit below the slides so they never cover text. */}
      <div className="relative z-10 flex items-center justify-center gap-1 pb-3">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => setCurrent((current - 1 + SLIDE_COUNT) % SLIDE_COUNT)}
          className="flex h-11 w-11 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        {Array.from({ length: SLIDE_COUNT }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to slide ${i + 1}`}
            aria-current={current === i}
            onClick={() => setCurrent(i)}
            className="flex h-11 w-11 items-center justify-center"
          >
            <span className={`h-2 rounded-full transition-all ${current === i ? "w-6 bg-white" : "w-2 bg-white/30"}`} />
          </button>
        ))}
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => setCurrent((current + 1) % SLIDE_COUNT)}
          className="flex h-11 w-11 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
