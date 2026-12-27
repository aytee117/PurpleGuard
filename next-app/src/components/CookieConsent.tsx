"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import {
  CONSENT_OPEN_EVENT,
  ConsentChoice,
  getConsent,
  setConsent,
} from "@/lib/consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (getConsent() === "unset") {
      setVisible(true);
    }
    const openHandler = () => setVisible(true);
    window.addEventListener(CONSENT_OPEN_EVENT, openHandler);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, openHandler);
  }, []);

  const choose = (choice: ConsentChoice) => {
    setConsent(choice);
    setVisible(false);
    toast({
      title:
        choice === "accepted"
          ? "Analytics cookies accepted"
          : "Analytics cookies rejected",
      description:
        choice === "accepted"
          ? "Thanks — analytics will help us improve the site."
          : "We won't load analytics cookies on your visits.",
    });
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] p-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:p-4"
    >
      <div className="pointer-events-auto mx-auto flex max-w-3xl flex-col gap-2 rounded-xl border border-purple-400/30 bg-slate-950 p-3 shadow-2xl sm:flex-row sm:items-center sm:gap-4">
        <p className="flex-1 text-sm leading-snug text-slate-200">
          We use cookies for analytics only, if you agree.{" "}
          <Link href="/privacy#cookies" className="text-purple-300 underline underline-offset-2 hover:text-purple-200">
            Privacy policy
          </Link>
        </p>
        <div className="flex gap-2">
          {(["accepted", "rejected"] as const).map((choice) => (
            <button
              key={choice}
              type="button"
              onClick={() => choose(choice)}
              className="min-h-11 flex-1 rounded-lg border border-white/40 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-300 sm:flex-none"
            >
              {choice === "accepted" ? "Accept" : "Reject"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
