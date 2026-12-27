// Where a visit started: the campaign tags on the first link, or the site that sent the visitor.
// Kept in memory for the open page only. Nothing is written to cookies or browser storage.

export type VisitSource = {
  source: string;
  medium: string;
  campaign: string;
  content: string;
  referrerHost: string;
  landingPath: string;
};

const SEARCH = /(^|\.)(google|bing|duckduckgo|yahoo|ecosia|yandex)\.[a-z.]+$/;
const SOCIAL = /(^|\.)(linkedin\.com|lnkd\.in|facebook\.com|instagram\.com|x\.com|twitter\.com|t\.co|youtube\.com)$/;
const AI = /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com)$/;

const clean = (value: string | null) => (value ?? "").trim().replace(/[^\w .:/+-]/g, "").slice(0, 100);

export function readVisitSource(href: string, referrer: string): VisitSource {
  const url = new URL(href);
  let host = "";
  try {
    host = referrer ? new URL(referrer).hostname.toLowerCase().replace(/^www\./, "") : "";
  } catch {
    host = "";
  }
  if (host === url.hostname.replace(/^www\./, "")) host = "";

  const visit = {
    source: clean(url.searchParams.get("utm_source")).toLowerCase(),
    medium: clean(url.searchParams.get("utm_medium")).toLowerCase(),
    campaign: clean(url.searchParams.get("utm_campaign")).toLowerCase(),
    content: clean(url.searchParams.get("utm_content")),
    referrerHost: clean(host),
    landingPath: url.pathname.slice(0, 200),
  };
  if (visit.source) return visit;

  // No tags on the link: name the channel from the site that sent the visitor.
  const medium = !host ? "none" : AI.test(host) ? "ai" : SEARCH.test(host) ? "organic" : SOCIAL.test(host) ? "social" : "referral";
  const source = !host
    ? "direct"
    : medium === "organic"
      ? host.match(SEARCH)![2]
      : /linkedin\.com$|lnkd\.in$/.test(host) ? "linkedin" : clean(host);
  return { ...visit, source, medium };
}

const firstVisit = typeof window === "undefined" ? null : readVisitSource(window.location.href, document.referrer);

export const getVisitSource = () => firstVisit;
