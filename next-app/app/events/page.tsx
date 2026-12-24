import type { Metadata } from "next";
import { getHubEvents, type EventItem } from "@/lib/events";
import { EventCard } from "@/components/events/EventCard";
import { breadcrumbJsonLd, collectionPageJsonLd, jsonLdScript, ogImageUrl } from "@/lib/json-ld";
import { WEBINARS_PLAYLIST_URL } from "@/lib/youtube-videos";

// Shorter than the original 3600s — events are now auto-discovered live
// from Graph, so this is the "how long until a newly published webinar
// shows up" window. Lower further if 5 minutes is still too slow.
export const revalidate = 300;

const URL = "https://www.purpleguard.io/events";
const TITLE = "Cybersecurity Webinars and Events | PurpleGuard";
const DESCRIPTION =
  "PurpleGuard events: free webinars in Arabic on email, identity, detection, SOC services and web app security, plus recaps of conferences we attend.";
const OG = ogImageUrl({
  title: "Cybersecurity webinars and events",
  subtitle: "Free sessions from the PurpleGuard team, delivered in Arabic",
  category: "Events",
});

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    siteName: "PurpleGuard",
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    images: [{ url: OG, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG] },
};

const breadcrumb = breadcrumbJsonLd([
  { name: "Home", url: "/" },
  { name: "Events", url: "/events" },
]);

function EventGrid({ events }: { events: EventItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <EventCard key={event.slug} event={event} />
      ))}
    </div>
  );
}

export default async function EventsPage() {
  const { upcoming, past } = await getHubEvents();

  const collection = collectionPageJsonLd({
    name: "Cybersecurity webinars and events",
    description: DESCRIPTION,
    url: "/events",
    items: [...upcoming, ...past].map((event) => ({ name: event.title, url: `/events/${event.slug}` })),
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(collection) }} />

      <main className="min-h-screen bg-background">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-16">
            <p className="pg-eyebrow mb-3 text-xs uppercase text-[#6633cc]">Events</p>
            <h1 className="max-w-3xl text-4xl font-bold text-slate-900 lg:text-5xl">
              Cybersecurity webinars and events
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-slate-600">
              Free webinars from the PurpleGuard team, delivered in Arabic, on email security, identity, managed
              detection and response, SOC services and web application security. To join one, register on its page:
              your join link arrives by email, and you don&apos;t need a Microsoft account. Past events include the conferences
              we have attended.
            </p>
          </div>
        </header>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <h2 className="mb-6 text-2xl font-bold text-slate-900">Upcoming</h2>
          {upcoming.length > 0 ? (
            <EventGrid events={upcoming} />
          ) : (
            <p className="text-slate-500">No upcoming events right now — check back soon.</p>
          )}

          {past.length > 0 && (
            <>
              <h2 className="mb-6 mt-14 text-2xl font-bold text-slate-900">Past events</h2>
              <EventGrid events={past} />
              <p className="mt-8">
                <a
                  href={WEBINARS_PLAYLIST_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#6633cc] hover:underline"
                >
                  Watch the webinar recordings on YouTube →
                </a>
              </p>
            </>
          )}
        </section>
      </main>
    </>
  );
}
