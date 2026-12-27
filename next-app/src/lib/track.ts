import { getConsent } from "@/lib/consent";

/** Fired by plain page scripts (the SOC questionnaire) that cannot import this file. */
export const TRACK_EVENT = "pg-track";

/**
 * Sends one Google Analytics event, only after the visitor accepted analytics cookies.
 * Never pass anything a visitor typed: names of pages, events and documents only.
 */
export function track(name: string, params: Record<string, string> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  if (getConsent() !== "accepted") return;
  window.gtag("event", name, { page_path: window.location.pathname, ...params });
}

/** The event for a contact link, or null for any other link. */
export function contactEvent(href: string): string | null {
  if (href.startsWith("tel:")) return "phone_click";
  if (href.startsWith("mailto:")) return "email_click";
  try {
    const host = new URL(href).hostname;
    if (host === "wa.me" || host === "api.whatsapp.com") return "whatsapp_click";
    if (host === "calendly.com") return "booking_click";
  } catch {}
  return null;
}
