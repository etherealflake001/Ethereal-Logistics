"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.play().catch(() => {});
  }, []);
  const pill = "rounded-full bg-black/60 min-h-11 px-4 text-sm hover:bg-black/80 active:scale-95 text-white backdrop-blur";
  return (
    <div className="relative overflow-hidden rounded-[28px] bg-black">
      <video ref={ref} src="/videos/delivery.mp4" poster="/videos/poster.jpg" muted={muted} loop playsInline preload="none"
        tabIndex={0} onClick={() => (ref.current?.paused ? ref.current.play() : ref.current?.pause())}
        onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); e.currentTarget.click(); } }} className="aspect-video w-full object-cover"
        title="Tap to pause or play" aria-label="A parcel is booked, collected by a rider and delivered" />
      <div className="absolute bottom-3 right-3 flex gap-2">
        <button className={pill} onClick={() => setMuted(!muted)}>{muted ? "Sound on" : "Sound off"}</button>
      </div>
    </div>
  );
}
