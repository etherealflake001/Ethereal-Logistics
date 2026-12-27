"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

export default function HeroVideo({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.play().catch(() => {
      // Browsers may block autoplay with sound until the visitor interacts.
    });
  }, []);

  return (
    <section className="hero-video bleed relative isolate flex min-h-[610px] items-center overflow-hidden bg-[#101827] text-white sm:min-h-[680px] lg:min-h-[min(760px,calc(100svh-58px))]">
      <video
        ref={ref}
        className="hero-video__media absolute inset-0 -z-20 h-full w-full object-cover"
        src="/videos/delivery.mp4"
        poster="/videos/poster.jpg"
        autoPlay
        muted={false}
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
