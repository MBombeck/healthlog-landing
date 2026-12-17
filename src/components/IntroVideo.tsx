"use client";

import { useRef, useState } from "react";

/* Content-hashed, served with a one-year immutable cache. The docs start page
   plays the same two films from here, so a new cut gets new names and the
   docs move to them in their own change. */
const INTRO_VIDEO = {
  webm: "/video/intro.11ecd0c0.webm",
  mp4: "/video/intro.3a757367.mp4",
  poster: "/video/intro-poster.c3a4e8a4.webp",
  captions: "/video/intro.5b5c2402.en.vtt",
};

/**
 * The one-minute intro film. Nothing loads before the click but the poster,
 * and the poster is a real image on top of the player, fetched first and
 * the hero's largest paint. A poster attribute is found late, and on the
 * player as well it would be the paint that counts. The film is silent, the
 * same cut as on GitHub, and never plays on its own, which also covers
 * reduced motion: everyone sees the still and a play button. The native
 * controls stay on for pause, captions and full screen. Without JavaScript the cover is hidden and the bare player
 * works on its own.
 */
export function IntroVideo() {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [started, setStarted] = useState(false);
  const start = () => {
    setStarted(true);
    void ref.current?.play();
  };

  return (
    <div className="relative">
      <video
        ref={ref}
        controls
        preload="none"
        muted
        playsInline
        width={1920}
        height={1080}
        aria-label="HealthLog in one minute: why your health data ends up in five apps, how HealthLog brings it onto your own server, and what a year with it looks like."
        onPlay={() => setStarted(true)}
        className="block aspect-video h-auto w-full bg-[#efede9]"
      >
        <source
          src={INTRO_VIDEO.webm}
          type='video/webm; codecs="av01.0.09M.10"'
        />
        <source src={INTRO_VIDEO.mp4} type="video/mp4" />
        <track
          kind="captions"
          src={INTRO_VIDEO.captions}
          srcLang="en"
          label="English"
        />
      </video>
      {!started && (
        // A click anywhere on the still starts the film; the button is the
        // control for keyboard and assistive technology.
        <div className="intro-cover" onClick={start}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, the file is already sized */}
          <img
            src={INTRO_VIDEO.poster}
            alt=""
            width={1280}
            height={720}
            fetchPriority="high"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              start();
            }}
            className="intro-play"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
              <polygon points="8,5 19,12 8,19" fill="currentColor" />
            </svg>
            <span>Watch the 1-minute intro</span>
          </button>
          <noscript>
            <style>{".intro-cover{display:none}"}</style>
          </noscript>
        </div>
      )}
    </div>
  );
}
