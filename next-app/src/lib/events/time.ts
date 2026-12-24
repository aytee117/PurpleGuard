// Teams gives a local wall-clock time plus a Windows zone name. Offsets come
// from the IANA database, per date: Egypt observes daylight saving time.

const WINDOWS_TO_IANA: Record<string, string> = {
  "Egypt Standard Time": "Africa/Cairo",
  "Arabian Standard Time": "Asia/Dubai",
  "Arab Standard Time": "Asia/Riyadh",
  UTC: "UTC",
};

const ZONE_LABELS: Record<string, string> = {
  "Africa/Cairo": "Cairo time",
  "Asia/Dubai": "Dubai time",
  "Asia/Riyadh": "Riyadh time",
};

// An unmapped zone is returned as it came, and its times are read as UTC.
export function toIanaZone(zone: string | null): string {
  if (!zone) return "UTC";
  return WINDOWS_TO_IANA[zone] ?? zone;
}

const wallAsUtc = (local: string) => new Date(`${local.slice(0, 19)}Z`);

function offsetMinutes(instant: number, zone: string): number {
  let parts: Intl.DateTimeFormatPart[];
  try {
    parts = new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).formatToParts(instant);
  } catch {
    return 0;
  }
  const part = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const wall = Date.UTC(part("year"), part("month") - 1, part("day"), part("hour"), part("minute"), part("second"));
  return Math.round((wall - instant) / 60_000);
}

/** The real UTC instant of a wall-clock time in a zone. */
export function toUtcInstant(local: string, zone: string): string {
  const wall = wallAsUtc(local).getTime();
  const guess = wall - offsetMinutes(wall, zone) * 60_000;
  return new Date(wall - offsetMinutes(guess, zone) * 60_000).toISOString();
}

/** ISO 8601 with the zone's offset on that date, e.g. 2026-08-31T11:30:00+03:00. */
export function toOffsetIso(local: string, zone: string): string {
  const offset = offsetMinutes(new Date(toUtcInstant(local, zone)).getTime(), zone);
  const pad = (n: number) => String(n).padStart(2, "0");
  const abs = Math.abs(offset);
  return `${local.slice(0, 19)}${offset < 0 ? "-" : "+"}${pad(Math.floor(abs / 60))}:${pad(abs % 60)}`;
}

// The labels echo the event's own local numbers, whatever the server's zone.
export function formatDate(local: string, month: "long" | "short" = "long"): string {
  return wallAsUtc(local).toLocaleDateString("en-US", { timeZone: "UTC", year: "numeric", month, day: "numeric" });
}

export function formatTime(local: string, zone: string): string {
  const time = wallAsUtc(local).toLocaleTimeString("en-US", { timeZone: "UTC", hour: "numeric", minute: "2-digit" });
  return `${time} (${ZONE_LABELS[zone] ?? zone})`;
}
