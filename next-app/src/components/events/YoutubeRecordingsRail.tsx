import { PlayCircle } from "lucide-react";
import { getPlaylistVideos, WEBINARS_PLAYLIST_URL } from "@/lib/youtube-videos";

// Thumbnails still use the no-auth i.ytimg.com convention even though the
// video list itself is now a live API pull — no reason to spend API quota
// on a thumbnail URL that's publicly derivable from the video ID alone.
function thumbnailUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

export async function YoutubeRecordingsRail() {
  const webinarRecordings = await getPlaylistVideos();
  if (webinarRecordings.length === 0) return null;

  return (
    <aside className="flex flex-col gap-4">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Past webinar recordings</h2>

      {/* Below `lg` this column stacks full-width under the event cards (see
          the page's grid), where cards are much wider/taller and the user is
          already scrolling the whole page — a second nested scroll area
          there would feel awkward, so the fixed-height "peek" treatment only
          applies at `lg`+, where this is a narrow fixed sidebar. Height is
          sized to show ~2 full cards plus a partial peek of a 3rd, signaling
          there's more without a "show more" label; scroll-snap settles on a
          full card instead of leaving it mid-scroll. */}
      <div className="relative">
        <div className="flex flex-col gap-3 lg:max-h-[520px] lg:overflow-y-auto lg:overscroll-contain lg:pr-1 lg:[scroll-snap-type:y_mandatory] lg:[scrollbar-width:thin]">
          {webinarRecordings.map((video) => (
            <a
              key={video.videoId}
              href={`https://www.youtube.com/watch?v=${video.videoId}&list=PLQOl777PBRPI`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex shrink-0 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#6633cc]/30 hover:shadow-md lg:[scroll-snap-align:start]"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element -- external, unoptimizable thumbnail */}
                <img
                  src={thumbnailUrl(video.videoId)}
                  alt={video.title}
                  className="h-full w-full object-cover transition-transform group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100">
                  <PlayCircle className="h-9 w-9 text-white" />
                </span>
              </div>
              <div className="p-3">
                <p className="text-sm font-medium leading-snug text-slate-900 group-hover:text-[#6633cc]">
                  {video.title}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Reinforces the peek: a soft fade into the page background at the
            bottom edge of the scroll area, only shown when there's enough
            content to actually scroll past 2 cards. */}
        {webinarRecordings.length > 2 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-10 bg-gradient-to-t from-[#f6f4fa] to-transparent lg:block"
          />
        )}
      </div>

      <a
        href={WEBINARS_PLAYLIST_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="text-center text-sm font-medium text-[#6633cc] hover:underline"
      >
        View full playlist →
      </a>
    </aside>
  );
}
