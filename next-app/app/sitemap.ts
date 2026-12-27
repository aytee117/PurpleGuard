import type { MetadataRoute } from "next";
import { getAllPosts, blogCategories, isCategoryIndexable } from "@/lib/blog";
import { getAllEvents } from "@/lib/events";
import { EVENT_RECORDS } from "@/lib/events/archive";
import { ROUTES, isPublic } from "@/lib/site-routes";

const BASE = "https://www.purpleguard.io";

// Page dates live in src/lib/site-routes.ts: the day each page's text, links or
// structured data last changed. Do not touch them for site-wide or cosmetic
// edits: Google stops trusting lastmod when it moves without a real change.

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
    ...Object.entries(ROUTES)
      .filter(([path]) => isPublic(path))
      .map(([path, route]) => entry(path, route.updated)),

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
