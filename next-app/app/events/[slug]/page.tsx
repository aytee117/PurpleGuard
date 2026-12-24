import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Clock, ExternalLink, Globe, MapPin, User } from "lucide-react";
import { getAllEvents, getEventBySlug, hasEnded, isUpcoming, type EventItem } from "@/lib/events";
import { MOWAFY, YARA, type EventSpeaker } from "@/lib/events/archive";
import { eventDescription } from "@/lib/events/meta";
import { EventRegistrationForm } from "@/components/events/EventRegistrationForm";
import { EventHeroImage } from "@/components/events/EventHeroImage";
import { RecordingBlock } from "@/components/events/RecordingBlock";
import { VideoOnClick } from "@/components/events/VideoOnClick";
import { listWebinarPresenters } from "@/lib/graph/webinar";
import {
  breadcrumbJsonLd,
  conferenceJsonLd,
  eventJsonLd,
  jsonLdScript,
  ogImageUrl,
  recordingJsonLd,
} from "@/lib/json-ld";

const BASE = "https://www.purpleguard.io";

// Shorter than the original 3600s: since events are now auto-discovered
// live from Graph (not a static registry), this is the effective "how long
// until a newly published webinar shows up" window. Lower further if 5
// minutes is still too slow; each revalidation is one Graph API call.
export const revalidate = 300;

export async function generateStaticParams() {
  // Best-effort warm cache of currently-known slugs at build time — a slug
  // published after this still renders fine on first request (Next's
  // default dynamicParams behavior) and gets cached per `revalidate` above.
  const events = await getAllEvents();
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return {};

  const url = `${BASE}/events/${event.slug}`;
  const description = eventDescription(event);
  const title = event.record?.conference ? `${event.title} | Events` : `${event.title} | PurpleGuard Events`;
  const image = event.record?.image;
  const og = ogImageUrl({ title: event.title, subtitle: "Delivered in Arabic", category: "Event" });
  const images = [{ url: og, width: 1200, height: 630, alt: event.title }];

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "PurpleGuard",
      url,
      title,
      description,
      images: image ? [{ url: image.src, alt: image.alt }] : images,
    },
    twitter: { card: "summary_large_image", title, description, images: [image?.src ?? og] },
  };
}

// Speakers in the committed record are confirmed, so they win over Teams, whose
// presenter list can be incomplete. Events without them are read live from
// Teams. Never throws.
async function resolveSpeakers(event: EventItem): Promise<EventSpeaker[]> {
  const recorded = event.record?.speakers ?? [];
  if (recorded.length > 0 || (event.record && hasEnded(event)) || !event.graphWebinarId) return recorded;

  const known = [MOWAFY, YARA];
  const normalize = (s: string) => s.trim().toLowerCase().replace("hamdy", "hamdi");
  try {
    const presenters = (await listWebinarPresenters(event.graphWebinarId))
      // Placeholders, not people.
      .filter((p) => !["guest speaker", "presenter"].includes(normalize(p.displayName)));
    if (presenters.length > 0) {
      return presenters.map((p) => {
        const extra = known.find((s) => normalize(s.name) === normalize(p.displayName));
        return {
          ...extra,
          name: extra?.name ?? p.displayName,
          title: extra?.title || [p.jobTitle, p.company].filter(Boolean).join(", "),
        };
      });
    }
    // Teams lists somebody, but nobody we can name.
    return [];
  } catch {
    // Graph not configured yet, or the call failed.
    return recorded;
  }
}

const panel = "rounded-2xl border border-slate-200 bg-white p-6";
const panelHeading = "mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500";
const bodyText = "text-[15px] leading-relaxed text-slate-700";

function timestamp(seconds: number): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  const hours = Math.floor(seconds / 3600);
  const rest = `${pad(Math.floor((seconds % 3600) / 60))}:${pad(seconds % 60)}`;
  return hours ? `${hours}:${rest}` : rest;
}

export default async function EventDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const upcoming = isUpcoming(event);
  const ended = hasEnded(event);
  const record = event.record;
  // A finished session shows our recap in place of the Teams invitation.
  const recap = ended ? record : undefined;
  const speakers = await resolveSpeakers(event);
  const conference = record?.conference;
  const path = `/events/${event.slug}`;
  const description = eventDescription(event);

  const schema: object[] = [
    breadcrumbJsonLd([
      { name: "Home", url: "/" },
      { name: "Events", url: "/events" },
      { name: event.title, url: path },
    ]),
    conference
      ? conferenceJsonLd({
          name: conference.name,
          description,
          url: path,
          date: event.startDate.slice(0, 10),
          image: record!.image!.src,
          venue: conference.venue,
          organizer: conference.organizer,
        })
      : eventJsonLd({
          name: event.title,
          description,
          url: path,
          startDate: event.startDate,
          endDate: event.endDate,
          image:
            record?.image?.src ??
            ogImageUrl({ title: event.title, subtitle: "Delivered in Arabic", category: "Event" }),
          // A host or moderator is not a performer.
          performers: speakers.filter((s) => !s.title.includes("moderator")).map((s) => s.name),
          upcoming,
        }),
  ];
  if (recap?.recording) {
    schema.push(recordingJsonLd({ ...recap.recording, name: recap.recording.title, description }));
  }

  return (
    <>
      {schema.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(data) }} />
      ))}

      <main className="min-h-screen bg-background">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-16">
            <p className="pg-eyebrow mb-3 text-xs uppercase text-[#6633cc]">{conference ? "Past conference" : ended ? "Past webinar" : "Event"}</p>
            <h1 className="text-3xl font-bold text-slate-900 lg:text-4xl">{event.title}</h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-4 w-4 text-[#6633cc]" />
                {event.dateLabel}
              </span>
              {conference ? (
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#6633cc]" />
                  {conference.venue.name}, {conference.venue.region}, Egypt
                </span>
              ) : (
                <>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[#6633cc]" />
                    {event.timeLabel}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Globe className="h-4 w-4 text-[#6633cc]" />
                    Delivered in Arabic{upcoming && ", free to attend"}
                  </span>
                </>
              )}
            </div>

            {/* On phones the form comes after the whole description. */}
            {upcoming && (
              <a
                href="#register"
                className="mt-6 inline-flex min-h-[44px] items-center rounded-lg bg-[#6633cc] px-5 text-sm font-semibold text-white hover:bg-[#5528ad] lg:hidden"
              >
                Register
              </a>
            )}
          </div>
        </header>

        {/* Directly under the date/time/language row. Uses the record's image
            when set, else the brand-gradient placeholder — the real Teams
            registration-page image is not available via the Graph API. */}
        <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-6">
          <EventHeroImage
            src={record?.image?.src}
            alt={record?.image?.alt ?? ""}
            className="aspect-[21/9] w-full rounded-2xl"
          />
        </div>

        <section className="mx-auto grid max-w-4xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:py-16">
          <div className="flex min-w-0 flex-col gap-5">
            {recap ? (
              <>
                <p className={bodyText}>{recap.summary}</p>
                <h2 className="mt-2 text-xl font-bold text-slate-900">{recap.coveredHeading}</h2>
                <ul className={`flex list-disc flex-col gap-2 pl-5 ${bodyText}`}>
                  {recap.covered.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {recap.note && (
                  <p className={bodyText}>
                    {recap.note.text} <span className="text-sm text-slate-500">{recap.note.source}</span>
                  </p>
                )}
                {recap.chapters && recap.recording && (
                  <>
                    <h2 className="mt-2 text-xl font-bold text-slate-900">Chapters</h2>
                    <ol className="flex flex-col gap-2 text-[15px] text-slate-700">
                      {recap.chapters.map((chapter) => (
                        <li key={chapter.seconds} className="flex gap-3">
                          <a
                            href={`https://www.youtube.com/watch?v=${recap.recording!.videoId}&t=${chapter.seconds}s`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-16 shrink-0 font-mono text-[#6633cc] hover:underline"
                          >
                            {timestamp(chapter.seconds)}
                          </a>
                          <span>{chapter.label}</span>
                        </li>
                      ))}
                    </ol>
                  </>
                )}
                {recap.sections?.map((section) => (
                  <div key={section.heading} className="mt-2 flex flex-col gap-3">
                    <h2 className="text-xl font-bold text-slate-900">{section.heading}</h2>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph} className={bodyText}>
                        {paragraph}
                      </p>
                    ))}
                    {section.list && (
                      <ul className={`flex list-disc flex-col gap-2 pl-5 ${bodyText}`}>
                        {section.list.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                    {section.link && (
                      <a
                        href={section.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#6633cc] hover:underline"
                      >
                        {section.link.label}
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    )}
                  </div>
                ))}
              </>
            ) : event.descriptionHtml ? (
              <div
                className="prose prose-slate max-w-none text-[15px] leading-relaxed prose-p:text-slate-700 prose-li:text-slate-700"
                dangerouslySetInnerHTML={{ __html: event.descriptionHtml }}
              />
            ) : (
              event.description.map((paragraph, i) => (
                <p key={i} className={bodyText}>
                  {paragraph}
                </p>
              ))
            )}

            {speakers.length > 0 && (
              <div className={`mt-2 ${panel}`}>
                <h2 className={panelHeading}>{speakers.length > 1 ? "Presenters" : "Presenter"}</h2>
                <div className="flex flex-col gap-6">
                  {speakers.map((speaker, i) => (
                    <div key={i} className="flex flex-col gap-3">
                      <div className="flex items-center gap-3">
                        {speaker.photo ? (
                          <Image
                            src={speaker.photo}
                            alt={speaker.name}
                            width={56}
                            height={56}
                            className="h-14 w-14 shrink-0 rounded-full object-cover"
                          />
                        ) : (
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-50 text-purple-500">
                            <User className="h-5 w-5" />
                          </span>
                        )}
                        <div>
                          <p className="font-semibold text-slate-900">{speaker.name}</p>
                          {speaker.title && <p className="text-sm text-slate-600">{speaker.title}</p>}
                          {speaker.linkedinUrl && (
                            <a
                              href={speaker.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-0.5 inline-flex items-center gap-1 text-sm font-medium text-purple-500 hover:text-purple-600"
                            >
                              LinkedIn profile
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex min-w-0 flex-col gap-5">
            {upcoming && (
              <div id="register" className="scroll-mt-24">
                <EventRegistrationForm eventSlug={event.slug} eventTitle={event.title} />
              </div>
            )}
            {!upcoming && !ended && (
              <div className={panel}>
                <p className="text-slate-600">Registration for this session has closed.</p>
              </div>
            )}
            {ended && !record && (
              <div className={panel}>
                <p className="text-slate-600">This event has ended.</p>
              </div>
            )}
            {recap?.recording && <RecordingBlock recording={recap.recording} />}
            {recap?.video && (
              <div className={panel}>
                <h2 className={panelHeading}>Video from the floor</h2>
                <VideoOnClick video={recap.video} title={event.title} />
              </div>
            )}
            {recap?.report && (
              <div className={panel}>
                <h2 className={panelHeading}>The report</h2>
                <p className="mb-3 text-[14.5px] leading-relaxed text-slate-700">
                  The team&apos;s findings on cyber threats in Egypt are on the report page.
                </p>
                <Link href={recap.report.href} className="font-medium text-[#6633cc] hover:underline">
                  {recap.report.label} →
                </Link>
              </div>
            )}
            {record?.service && (
              <div className={panel}>
                <h2 className={panelHeading}>Related service</h2>
                <Link href={record.service.href} className="font-medium text-[#6633cc] hover:underline">
                  {record.service.label} →
                </Link>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
