"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

export default function HeroVideo({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
      return;
    }
    video.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, []);

  const togglePlayback = async () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      await video.play().catch(() => {});
      setPlaying(!video.paused);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <section className="hero-video relative isolate flex min-h-[610px] items-center overflow-hidden rounded-[30px] bg-[#101827] text-white sm:min-h-[680px]">
      <video
        ref={ref}
        className="hero-video__media absolute inset-0 -z-20 h-full w-full object-cover"
        src="/videos/delivery.mp4"
        poster="/videos/poster.jpg"
        muted={muted}
        loop
        playsInline
        preload="metadata"
        aria-label="Ethereal Logistics delivery journey"
      />
      <div className="hero-video__shade absolute inset-0 -z-10" aria-hidden="true" />
      <div className="hero-video__grain absolute inset-0 -z-10" aria-hidden="true" />
      <div className="relative z-10 w-full px-6 py-20 sm:px-10 md:px-16 lg:px-20">
        {children}
      </div>
      <div className="absolute bottom-5 right-5 z-20 flex flex-wrap items-center gap-2 sm:bottom-7 sm:right-7">
        <button onClick={togglePlayback} className="hero-control" aria-label={playing ? "Pause background video" : "Play background video"}>{playing ? "Ⅱ" : "▶"} <span>{playing ? "Pause" : "Play"}</span></button>
        <button onClick={() => setMuted((value) => !value)} className="hero-control" aria-label={muted ? "Turn video sound on" : "Mute video"}>{muted ? "◖" : "◗"} <span>{muted ? "Sound off" : "Sound on"}</span></button>
      </div>
    </section>
  );
}
