import type { EventItem } from "./index";
import { hasEnded } from "./index";

const MAX = 155;

function plainText(event: EventItem): string {
  return (event.descriptionHtml ?? event.description.join(" "))
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

/** The hand-written text where there is one, else the Teams text cut at a word. */
export function eventDescription(event: EventItem): string {
  if (event.record) return event.record.metaDescription;
  const text = plainText(event);
  if (text.length < 60) {
    const action = hasEnded(event) ? "About the session." : "Register on this page.";
    return `${event.title}: a PurpleGuard webinar, delivered online in Arabic. ${action}`;
  }
  if (text.length <= MAX) return text;
  const cut = text.slice(0, MAX - 2);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.!?|-]+$/, "")}...`;
}
