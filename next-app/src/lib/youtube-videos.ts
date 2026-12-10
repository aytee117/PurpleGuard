// Live YouTube Data API v3 pull of the webinar recordings playlist, so a
// newly uploaded recording shows up on the events hub without a code
// change. `fallbackRecordings` below is the safety net — used when
// `YOUTUBE_API_KEY` isn't set (e.g. local dev) or the live call fails, so
// the rail still shows something rather than going empty. Revisit if this
// channel ever has more than 50 videos in the playlist — `maxResults` is
// capped at the API's own per-page max and this doesn't paginate further.

export interface YoutubeVideo {
  videoId: string;
  title: string;
}

// Extracted from the playlist link below — the `?list=` query param.
const PLAYLIST_ID = "PLQOl777PBRPI";

// Playlist link as given — kept verbatim rather than reconstructed.
export const WEBINARS_PLAYLIST_URL = "https://www.youtube.com/watch?v=C7OWRgUR2gU&list=PLQOl777PBRPI";

// Fallback only — not the source of truth once YOUTUBE_API_KEY is set.
const fallbackRecordings: YoutubeVideo[] = [
  { videoId: "C7OWRgUR2gU", title: "AI Email Protection Webinar" },
];

interface PlaylistItemsResponse {
  items?: Array<{
    snippet?: {
      title?: string;
      resourceId?: { videoId?: string };
    };
  }>;
}

export async function getPlaylistVideos(): Promise<YoutubeVideo[]> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) return fallbackRecordings;

  try {
    const params = new URLSearchParams({
      part: "snippet",
      playlistId: PLAYLIST_ID,
      maxResults: "50",
      key: apiKey,
    });
    const res = await fetch(`https://www.googleapis.com/youtube/v3/playlistItems?${params.toString()}`, {
      // Playlist contents change far less often than events — a longer
      // window than the events hub's own 300s keeps API quota usage low.
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      console.error(`YouTube playlistItems.list failed (${res.status}):`, await res.text().catch(() => ""));
      return fallbackRecordings;
    }

    const data = (await res.json()) as PlaylistItemsResponse;
    const videos = (data.items ?? [])
      .map((item) => ({
        videoId: item.snippet?.resourceId?.videoId ?? "",
        title: item.snippet?.title ?? "",
      }))
      // YouTube keeps a placeholder entry in the playlist for a video
      // that's since been removed/made private, rather than omitting it —
      // filter those out rather than showing a broken/unlabeled card.
      .filter((v) => v.videoId && v.title && v.title !== "Private video" && v.title !== "Deleted video");

    return videos.length > 0 ? videos : fallbackRecordings;
  } catch (err) {
    console.error("YouTube playlistItems.list failed:", err);
    return fallbackRecordings;
  }
}
