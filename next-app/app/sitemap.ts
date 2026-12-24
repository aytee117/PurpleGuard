import type { MetadataRoute } from "next";
import { getAllPosts, blogCategories, isCategoryIndexable } from "@/lib/blog";
import { getAllEvents } from "@/lib/events";
import { EVENT_RECORDS } from "@/lib/events/archive";

const BASE = "https://www.purpleguard.io";

// Date (YYYY-MM-DD) each page's content last changed: its text, links or
// structured data. Update it in the same commit as the content change. Do not
// touch it for site-wide or cosmetic edits (colours, headers, footer): Google
// stops trusting lastmod when it moves without a real change. The build cannot
// read these from git, because Vercel clones only the latest commits.
const PAGES: Record<string, string> = {
  "": "2026-12-24",
  "/services": "2026-03-29",
  "/services/purple-x": "2026-03-29",
  "/services/managed-x": "2026-03-29",
  "/solutions": "2026-03-29",

  "/services/purple-x/purplevapt": "2026-04-10",
  "/services/purple-x/purplesoc": "2026-07-09",
  "/services/purple-x/purplesentinel": "2026-03-29",
  "/services/purple-x/purplesentry": "2026-03-29",
  "/services/purple-x/purplestrike": "2026-03-29",
  "/services/purple-x/purpleconfig": "2026-03-29",
  "/services/purple-x/purplereveal": "2026-03-29",

  "/services/managed-x/managed-endpoint": "2026-03-29",
  "/services/managed-x/managed-edr": "2026-03-29",
  "/services/managed-x/managed-firewall": "2026-03-29",
  "/services/managed-x/managed-waf": "2026-03-29",
  "/services/managed-x/managed-email-security": "2026-03-29",
  "/services/managed-x/managed-backup-bcdr": "2026-03-29",
  "/services/managed-x/managed-identity": "2026-03-29",
  "/services/managed-x/managed-sase-ztna": "2026-03-29",

  "/solutions/compliance-audit-readiness": "2026-03-29",
  "/solutions/ransomware-defense": "2026-03-29",
  "/solutions/cloud-saas-security": "2026-03-29",
  "/solutions/external-attack-surface-management": "2026-03-29",
  "/solutions/zero-trust-secure-remote-access": "2026-03-29",

  "/pricing": "2026-03-29",
  "/about": "2026-12-24",
  "/privacy": "2026-12-24",
  "/terms": "2026-12-24",
  "/reports/egypt-threat-report-2026": "2026-12-24",
};

// The hub and the pages built from src/lib/events/archive.ts.
const EVENTS_UPDATED = "2026-12-24";

// No date is better than a wrong one: missing and future dates are left out.
function entry(path: string, date?: string): MetadataRoute.Sitemap[number] {
  const url = `${BASE}${path}`;
  return date && new Date(date).getTime() <= Date.now() ? { url, lastModified: date } : { url };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = getAllPosts();
  const postDate = (post: (typeof posts)[number]) => post.updatedAt ?? post.publishedAt;
  const newest = (list: typeof posts) => list.map(postDate).sort().at(-1);

  const events = await getAllEvents();

  return [
    ...Object.entries(PAGES).map(([path, date]) => entry(path, date)),

    // The blog index has its own text, so it can be newer than the newest post.
    entry("/blog", ["2026-12-24", newest(posts) ?? ""].sort().at(-1)),
    ...blogCategories
      .filter((cat) => isCategoryIndexable(cat.name))
      .map((cat) =>
        entry(`/blog/category/${cat.slug}`, newest(posts.filter((post) => post.category === cat.name))),
      ),
    ...posts.map((post) => entry(`/blog/${post.slug}`, postDate(post))),

    // Teams gives no last-edited date for a webinar, and its start date is not
    // one, so only events with a committed record carry a date.
    entry("/events", EVENTS_UPDATED),
    ...events.map((event) =>
      entry(`/events/${event.slug}`, EVENT_RECORDS.some((r) => r.slug === event.slug) ? EVENTS_UPDATED : undefined),
    ),
  ];
}
