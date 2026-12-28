"use client";

import Image from "next/image";
import { useRef, useState } from "react";

/**
 * The brand film on the homepage. Only the poster loads with the page: the
 * video itself is fetched when someone presses play, so it never slows the
 * first visit. Phones get the smaller file.
 *
 * The file is attached on the press rather than deferred with preload="none":
 * with that, Safari on iPhone can drop the play request and sit at 00:00.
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
      >
        <track kind="captions" src="/film/beneath-the-surface.en.vtt" srcLang="en" label="English" />
      </video>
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
