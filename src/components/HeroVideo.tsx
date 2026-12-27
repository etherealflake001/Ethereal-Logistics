"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

export default function HeroVideo({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    // Try the requested sound-on autoplay first. Browsers commonly block this.
    video.muted = false;
    const startWithSound = video.play();

    startWithSound.catch(() => {
      // Reliable fallback: start the moving background silently.
      video.muted = true;
      video.play().catch(() => {});
    });

    // Browsers only permit audible playback after a user gesture in many cases.
    // Unmute automatically on the visitor's first interaction; no controls needed.
    const enableSound = () => {
      if (video.paused) video.play().catch(() => {});
      video.muted = false;
      window.removeEventListener("pointerdown", enableSound, true);
      window.removeEventListener("keydown", enableSound, true);
    };

    window.addEventListener("pointerdown", enableSound, true);
    window.addEventListener("keydown", enableSound, true);

    return () => {
      window.removeEventListener("pointerdown", enableSound, true);
      window.removeEventListener("keydown", enableSound, true);
    };
  }, []);

  return (
    <section className="hero-video bleed relative isolate flex items-center overflow-hidden bg-[#101827] text-white">
      <video
        ref={ref}
        className="hero-video__media absolute inset-0 -z-20 h-full w-full object-cover"
        src="/videos/delivery.mp4"
        poster="/videos/poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Ethereal Logistics delivery journey"
      />
      <div className="hero-video__shade absolute inset-0 -z-10" aria-hidden="true" />
      <div className="hero-video__grain absolute inset-0 -z-10" aria-hidden="true" />
      <div className="relative z-10 w-full px-6 py-24 sm:px-10 md:px-16 lg:px-20">
        {children}
      </div>
    </section>
  );
}
