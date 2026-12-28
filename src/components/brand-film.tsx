"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const seconds = (time: string) =>
  time.split(":").reduce((total, part) => total * 60 + Number(part), 0);

/** Adds our own simple caption file (time line, then text) as a text track. */
async function addCaptions(el: HTMLVideoElement) {
  const response = await fetch("/film/beneath-the-surface.en.vtt");
  if (!response.ok) return;
  const file = await response.text();
  const track = el.addTextTrack("captions", "English", "en");
  track.mode = "disabled"; // Off until the viewer turns captions on.
  for (const block of file.split(/\r?\n\r?\n/)) {
    const cue = block.trim().match(/^([\d:.]+) --> ([\d:.]+)\r?\n([\s\S]+)$/);
    if (cue) track.addCue(new VTTCue(seconds(cue[1]), seconds(cue[2]), cue[3]));
  }
}

/**
 * The brand film on the homepage. Only the poster loads with the page: the
 * video itself is fetched when someone presses play, so it never slows the
 * first visit. Phones get the smaller file.
 *
 * Do not add a <track> element: on iOS 27 it stops Safari from loading the
 * video at all. The captions are added by script once the film is playing.
 */
export function BrandFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function play() {
    const el = video.current;
    if (!el) return;
    const phone = window.matchMedia("(max-width: 640px)").matches;
    el.poster = "/film/beneath-the-surface-poster.jpg";
    el.src = `/film/beneath-the-surface-${phone ? "480" : "720"}.mp4`;
    el.addEventListener("playing", () => {
      addCaptions(el).catch(() => { /* The film plays on without captions. */ });
    }, { once: true });
    // Must stay inside the press itself, or browsers block playback with sound.
    el.play().catch(() => {
      // The native controls are showing by now, so they can press play there.
    });
    setStarted(true);
    // Move focus with the reader: the button they pressed is about to go.
    el.focus();
  }

  return (
    <div className="relative aspect-[13/6] overflow-hidden rounded-2xl border border-blue-900 bg-[#081a35] sm:rounded-[2rem]">
      <video
        ref={video}
        controls={started}
        tabIndex={started ? 0 : -1}
        playsInline
        preload="auto"
        aria-label="Beneath the Surface, a short film by Mubien Ahsan"
        className="absolute inset-0 h-full w-full"
      />
      {!started && (
        <button
          type="button"
          onClick={play}
          className="group absolute inset-0 cursor-pointer rounded-[inherit] text-left focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white"
        >
          <Image
            src="/film/beneath-the-surface-poster.jpg"
            alt=""
            fill
            sizes="(min-width: 1536px) 84rem, (min-width: 1024px) calc(100vw - 5rem), calc(100vw - 2.5rem)"
            className="object-cover"
          />
          <span className="absolute bottom-3 left-3 flex items-center gap-2.5 rounded-full bg-orange px-4 py-2 text-sm font-semibold text-white shadow-lg transition-transform group-hover:-translate-y-0.5 sm:bottom-8 sm:left-8 sm:px-6 sm:py-3 sm:text-base">
            <svg aria-hidden viewBox="0 0 12 14" className="h-3.5 w-3 fill-current"><path d="M0 0l12 7-12 7z" /></svg>
            Watch the film <span className="font-normal">1:28</span>
          </span>
        </button>
      )}
    </div>
  );
}
