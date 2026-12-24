"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PlayCircle } from "lucide-react";
import type { EventVideo } from "@/lib/events/archive";

// Nothing of the video is requested until the visitor presses play: only the
// poster is on the page. The box keeps the portrait ratio, so nothing shifts.
export function VideoOnClick({ video, title }: { video: EventVideo; title: string }) {
  const [playing, setPlaying] = useState(false);
  const player = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (playing) player.current?.focus();
  }, [playing]);

  return (
    <figure className="mx-auto w-full max-w-[320px]">
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl bg-slate-900">
        {playing ? (
          <video
            ref={player}
            src={video.src}
            poster={video.poster.src}
            controls
            autoPlay
            playsInline
            tabIndex={0}
            aria-label={title}
            className="h-full w-full object-contain"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${title}, ${video.durationSeconds} seconds`}
            className="group absolute inset-0 h-full w-full"
          >
            <Image src={video.poster.src} alt={video.poster.alt} fill sizes="320px" className="object-cover" />
            <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/30">
              <PlayCircle className="h-16 w-16 text-white" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-sm text-slate-600">{video.durationSeconds} seconds, with sound</figcaption>
    </figure>
  );
}
