import type { BlogPost, ContentBlock, InlineNode } from "./types";
import { egyptCyberthreatLandscape2026 } from "./posts/egypt-cyberthreat-landscape-2026";

export type { BlogPost, ArticleSection, ContentBlock, InlineNode, InlineLink } from "./types";
export { getAuthor } from "./authors";

/**
 * Blog categories (primary taxonomy — one per post).
 *
 * The category archive URL is `/blog/category/{slug}`. Keep this list
 * authoritative: every post's `category` must match one of these `name`s, so
 * category pages, filter chips, and the future CMS all read from a single source
 * of truth. `description` is both the meta description (130-155 characters) and
 * the intro shown on the category page.
 */
export interface BlogCategory {
  slug: string;
  name: string;
  description: string;
}

export const blogCategories: BlogCategory[] = [
  {
    slug: "threat-intelligence",
    name: "Threat Intelligence",
    description:
      "Threat intelligence from PurpleGuard for IT and security managers in the UAE, Egypt and Saudi Arabia: the cyber threats facing regional organisations.",
  },
  {
    slug: "compliance-regulations",
    name: "Compliance & Regulations",
    description:
      "The PurpleGuard blog category for security work aligned to regulatory frameworks in the UAE, Egypt and Saudi Arabia, for IT and security managers.",
  },
  {
    slug: "security-guidance",
    name: "Security Guidance",
    description:
      "The PurpleGuard blog category for practical security guidance, written for IT and security managers in the UAE, Egypt and Saudi Arabia who defend them.",
  },
  {
    slug: "company-product-news",
    name: "Company & Product News",
    description:
      "The PurpleGuard blog category for company and product news: announcements about our services and events in the UAE, Egypt and Saudi Arabia.",
  },
];

export function categoryBySlug(slug: string): BlogCategory | undefined {
  return blogCategories.find((c) => c.slug === slug);
}

export function categoryByName(name: string): BlogCategory | undefined {
  return blogCategories.find((c) => c.name === name);
}

/** All posts, newest first. Add new posts here. */
const posts: BlogPost[] = [egyptCyberthreatLandscape2026];

export function getAllPosts(): BlogPost[] {
  return [...posts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getPostsByCategory(name: string): BlogPost[] {
  return getAllPosts().filter((p) => p.category === name);
}

/** A category with fewer posts is `noindex, follow` and left out of the sitemap. */
const MIN_POSTS_TO_INDEX = 3;

export function isCategoryIndexable(name: string): boolean {
  return getPostsByCategory(name).length >= MIN_POSTS_TO_INDEX;
}

/** Section headings → table-of-contents entries. */
export function tableOfContents(post: BlogPost): { id: string; heading: string }[] {
  return post.sections.map((s) => ({ id: s.id, heading: s.heading }));
}

function countInline(nodes: InlineNode[]): number {
  return nodes.reduce((sum, n) => {
    const text = typeof n === "string" ? n : n.text;
    return sum + text.trim().split(/\s+/).filter(Boolean).length;
  }, 0);
}

function countBlocks(blocks: ContentBlock[]): number {
  return blocks.reduce((sum, block) => {
    if (block.type === "list") {
      return sum + block.items.reduce((s, item) => s + countInline(item), 0);
    }
    return sum + countInline(block.content);
  }, 0);
}

/** Estimated reading time in whole minutes (~220 wpm), floored at 1. */
export function readingTimeMinutes(post: BlogPost): number {
  const words =
    countBlocks(post.intro) +
    post.sections.reduce((sum, s) => sum + s.heading.split(/\s+/).length + countBlocks(s.blocks), 0);
  return Math.max(1, Math.round(words / 220));
}
