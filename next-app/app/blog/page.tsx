import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { PostCard } from "@/components/blog/PostCard";
import { CategoryChips } from "@/components/blog/CategoryChips";
import { collectionPageJsonLd } from "@/lib/blog/json-ld";
import { breadcrumbJsonLd, ogImageUrl } from "@/lib/json-ld";
import Link from "next/link";

const TITLE = "Cybersecurity Blog — Insights & Resources | PurpleGuard";
const DESCRIPTION =
  "PurpleGuard's cybersecurity blog for IT and security managers in the UAE, Egypt and Saudi Arabia: regional threats and what they mean for your team.";
const OG = ogImageUrl({
  title: "Cybersecurity insights for the region",
  subtitle: "For IT and security managers in the UAE, Egypt and Saudi Arabia",
  category: "Blog",
});

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "https://www.purpleguard.io/blog" },
  openGraph: {
    type: "website",
    siteName: "PurpleGuard",
    locale: "en_US",
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.purpleguard.io/blog",
    images: [{ url: OG, width: 1200, height: 630, alt: "PurpleGuard blog: cybersecurity insights for the region" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG, alt: "PurpleGuard blog: cybersecurity insights for the region" }],
  },
};

const breadcrumb = breadcrumbJsonLd([
  { name: "Home", url: "/" },
  { name: "Blog", url: "/blog" },
]);

export default function BlogPage() {
  const posts = getAllPosts();
  const collection = collectionPageJsonLd({
    name: "PurpleGuard Insights",
    description: DESCRIPTION,
    url: "/blog",
    posts,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection) }} />

      <main className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
            <p className="pg-eyebrow mb-3 text-xs uppercase text-[#6633cc]">PurpleGuard Insights</p>
            <h1 className="max-w-3xl text-4xl font-bold text-slate-900 lg:text-5xl">
              Cybersecurity insights for the region
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-slate-600">
              The PurpleGuard blog is written for IT and security managers in the UAE, Egypt and
              Saudi Arabia. It is where our team explains the cyber threats facing organisations in
              the region, what they mean for the people who have to defend against them, and what to
              check next.
            </p>
            <p className="mt-3 max-w-2xl text-slate-600">
              For Egypt, we are preparing the{" "}
              <Link
                href="/reports/egypt-threat-report-2026"
                className="font-medium text-[#6633cc] underline underline-offset-4 hover:text-[#5528ad]"
              >
                Egypt 2026 threat report
              </Link>
              . The full report is due in early 2027; its page has first-half figures and a waitlist.
            </p>
          </div>
        </header>

        {/* Archive */}
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="mb-10">
            <CategoryChips active="all" />
          </div>

          {posts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <p className="text-slate-500">No articles published yet — check back soon.</p>
          )}
        </section>
      </main>
    </>
  );
}
