import { ORG_ID, WEBSITE_ID } from "@/lib/json-ld";
import type { BlogPost } from "./types";

const BASE = "https://www.purpleguard.io";

/** The blog index or a category archive, listing the posts shown on it. */
export function collectionPageJsonLd({
  name,
  description,
  url,
  posts,
}: {
  name: string;
  description: string;
  url: string;
  posts: BlogPost[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${BASE}${url}#webpage`,
    url: `${BASE}${url}`,
    name,
    description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${BASE}/blog/${post.slug}`,
        name: post.title,
      })),
    },
  };
}
