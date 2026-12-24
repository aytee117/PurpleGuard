import { PlayCircle } from "lucide-react";
import type { EventRecording } from "@/lib/events/archive";

// A thumbnail link rather than an embedded player: no third-party frame, so
// nothing from YouTube runs before the visitor chooses to go there.
export function RecordingBlock({ recording }: { recording: EventRecording }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">Recording</h2>
      <a
        href={`https://www.youtube.com/watch?v=${recording.videoId}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group block"
      >
        <span className="relative block aspect-video w-full overflow-hidden rounded-xl bg-slate-100">
          {/* eslint-disable-next-line @next/next/no-img-element -- external, unoptimizable thumbnail */}
          <img
            src={`https://i.ytimg.com/vi/${recording.videoId}/hqdefault.jpg`}
            alt=""
            className="h-full w-full object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/20">
            <PlayCircle className="h-10 w-10 text-white" />
          </span>
        </span>
        <span className="mt-3 block text-sm font-medium text-[#6633cc] group-hover:underline">
          Watch the recording on YouTube (in Arabic) →
        </span>
      </a>
    </div>
  );
}
