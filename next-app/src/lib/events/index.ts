// Events registry. Published Teams webinars are read live from Microsoft
// Graph (listPublishedWebinars), so a newly published one appears on /events
// without a code change. The committed record in ./archive.ts adds what Graph
// cannot hold: recap, recording and service link for past sessions. Graph wins
// for scheduling and registration. Past sessions render from the record even
// when Graph fails or no longer lists them; an upcoming record is used only
// when the Graph call fails or is not configured.
//
// Cache/refresh note: this depends on a live external call, fronted by Next's
// ISR (`revalidate` on the hub/detail pages), so a new webinar shows up within
// that window, not instantly.

import { listPublishedWebinars, type DiscoveredWebinar } from "@/lib/graph/webinar";
import { sanitizeEventDescriptionHtml } from "@/lib/sanitize-html";
import { EVENT_RECORDS, getEventRecord, type EventRecord } from "./archive";
import { formatDate, formatTime, toIanaZone, toOffsetIso, toUtcInstant } from "./time";

export interface EventItem {
  slug: string;
  title: string;
  status: "upcoming" | "cancelled";
  // Real UTC instants.
  startsAt: string;
  // Falls back to startsAt + 90 minutes when the length is not known.
  endsAt: string;
  // With the zone's offset, for structured data. No end when it is not known.
  startDate: string;
  endDate?: string;
  // Wall-clock labels in the event's own zone.
  dateLabel: string;
  shortDateLabel: string;
  timeLabel: string;
  // Empty when the event comes from the committed record alone.
  graphWebinarId: string;
  // Plain-text Teams descriptions. Rich-text ones arrive as `descriptionHtml`
  // (already sanitized), which takes priority.
  description: string[];
  descriptionHtml?: string;
  record?: EventRecord;
}

const FALLBACK_LENGTH_MS = 90 * 60 * 1000;

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const tidy = (title: string) => title.replace(/\s+/g, " ").trim();

function schedule(start: string | null, end: string | null, zone: string, endZone = zone) {
  const local = start ?? "1970-01-01T00:00:00";
  const startsAt = toUtcInstant(local, zone);
  return {
    startsAt,
    endsAt: end ? toUtcInstant(end, endZone) : new Date(new Date(startsAt).getTime() + FALLBACK_LENGTH_MS).toISOString(),
    startDate: toOffsetIso(local, zone),
    endDate: end ? toOffsetIso(end, endZone) : undefined,
    dateLabel: start ? formatDate(start) : "",
    shortDateLabel: start ? formatDate(start, "short") : "",
    timeLabel: start ? formatTime(start, zone) : "",
  };
}

function fromWebinar(webinar: DiscoveredWebinar, slug: string): EventItem {
  // A later webinar that reuses an old title must not inherit that session's recap.
  const candidate = getEventRecord(slug);
  const record =
    candidate && (!candidate.held || webinar.startDateTime?.slice(0, 10) === candidate.start.slice(0, 10))
      ? candidate
      : undefined;
  const zone = toIanaZone(webinar.startTimeZone);

  return {
    slug,
    title: tidy(webinar.displayName),
    status: "upcoming",
    ...schedule(
      webinar.startDateTime,
      webinar.endDateTime,
      zone,
      webinar.endTimeZone ? toIanaZone(webinar.endTimeZone) : zone
    ),
    graphWebinarId: webinar.id,
    description: webinar.description && !webinar.descriptionIsHtml ? [webinar.description] : [],
    descriptionHtml:
      webinar.description && webinar.descriptionIsHtml
        ? sanitizeEventDescriptionHtml(webinar.description)
        : undefined,
    record,
  };
}

function fromRecord(record: EventRecord): EventItem {
  return {
    slug: record.slug,
    title: record.title,
    status: "upcoming",
    ...schedule(record.start, record.end ?? null, record.timeZone),
    // A conference has a date, not a start time.
    ...(record.conference ? { timeLabel: "" } : {}),
    graphWebinarId: "",
    description: [],
    descriptionHtml: record.upcomingHtml,
    record,
  };
}

async function discoverEvents(): Promise<EventItem[]> {
  let webinars: DiscoveredWebinar[] | null = null;
  try {
    webinars = await listPublishedWebinars();
  } catch (err) {
    // Graph not configured, or the call failed: fall back to the committed
    // record. Logged so a real misconfiguration shows in the runtime logs.
    console.error("listPublishedWebinars failed, using the committed event record:", err);
  }

  const usedSlugs = new Set<string>();
  const events = (webinars ?? [])
    .filter((webinar) => webinar.status !== "canceled")
    .map((webinar) => {
      let slug = slugify(webinar.displayName) || webinar.id.slice(0, 8);
      if (usedSlugs.has(slug)) slug = `${slug}-${webinar.id.slice(0, 6)}`;
      usedSlugs.add(slug);
      return fromWebinar(webinar, slug);
    });

  const cancelled = new Set(
    (webinars ?? []).filter((webinar) => webinar.status === "canceled").map((w) => slugify(w.displayName))
  );

  for (const record of EVENT_RECORDS) {
    if (usedSlugs.has(record.slug)) continue;
    if (!record.held && cancelled.has(record.slug)) continue;
    const event = fromRecord(record);
    if (webinars === null || hasEnded(event)) events.push(event);
  }

  return events;
}

export async function getAllEvents(): Promise<EventItem[]> {
  return discoverEvents();
}

export async function getEventBySlug(slug: string): Promise<EventItem | undefined> {
  const events = await discoverEvents();
  return events.find((e) => e.slug === slug);
}

/** Not started yet: registration is open. */
export function isUpcoming(event: EventItem): boolean {
  if (event.status === "cancelled") return false;
  return new Date(event.startsAt).getTime() >= Date.now();
}

export function hasEnded(event: EventItem): boolean {
  return new Date(event.endsAt).getTime() < Date.now();
}

const byStart = (a: EventItem, b: EventItem) => new Date(a.startsAt).getTime() - new Date(b.startsAt).getTime();

/** Sessions still to come or running (soonest first), and finished ones (newest first). */
export async function getHubEvents(): Promise<{ upcoming: EventItem[]; past: EventItem[] }> {
  const events = (await discoverEvents()).filter((e) => e.status !== "cancelled");
  return {
    upcoming: events.filter((e) => !hasEnded(e)).sort(byStart),
    past: events.filter(hasEnded).sort(byStart).reverse(),
  };
}
