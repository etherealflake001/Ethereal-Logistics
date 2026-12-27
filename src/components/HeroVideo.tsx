"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.play().catch(() => {});
  }, []);
  const pill = "rounded-full bg-black/60 px-4 py-2 text-sm text-white backdrop-blur";
  return (
    <div className="relative overflow-hidden rounded-[28px] bg-black">
      <video ref={ref} src="/videos/delivery.mp4" poster="/videos/poster.jpg" muted={muted} loop playsInline preload="metadata"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} className="aspect-video w-full object-cover"
        aria-label="A parcel is booked, collected by a rider and delivered" />
      <div className="absolute bottom-3 right-3 flex gap-2">
        <button className={pill} onClick={() => (playing ? ref.current?.pause() : ref.current?.play())}>{playing ? "Pause" : "Play"}</button>
        <button className={pill} onClick={() => setMuted(!muted)}>{muted ? "Sound on" : "Sound off"}</button>
      </div>
    </div>
  );
}
