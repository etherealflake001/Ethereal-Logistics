"use client";

import { useEffect, useState } from "react";

const steps = [
  { name: "Booked", note: "Your tracking ID is ready.", rider: -110, x: 66, y: 196 },
  { name: "Picked up", note: "The rider has your parcel.", rider: 70, x: 73, y: 166 },
  { name: "In transit", note: "Your parcel is on the road.", rider: 160, x: 163, y: 166 },
  { name: "Out for delivery", note: "Almost at the door.", rider: 232, x: 235, y: 166 },
  { name: "Delivered", note: "Parcel received.", rider: 232, x: 326, y: 196 },
];
const move = (x: number, y = 0) => ({ transform: `translate(${x}px, ${y}px)` });

export default function DeliveryStory() {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setAt((at + 1) % steps.length), 2600);
    return () => clearTimeout(t);
  }, [at, playing]);
  const s = steps[at];
  const moving = playing && at > 0 && at < 4;

  return (
    <div className="glass p-4 sm:p-6">
      <p key={at} className="pop mx-auto w-fit rounded-full bg-white px-4 py-2 text-sm text-[#0A1B2E]"><b>{s.name}.</b> {s.note}</p>
      <svg viewBox="0 0 400 250" className="scene mt-2 w-full" role="img" aria-label={`Delivery step: ${s.name}`}>
        <circle cx="340" cy="45" r="20" fill="#7CF2C4" opacity=".9" />
        <path d="M0 215V160h30v-30h34v55h60v-45h30v45h50v-70h36v70h55v-35h30v65z" fill="#17314D" />
        <path d="M14 215v-70l46-24 46 24v70z" fill="#C5D2E0" />
        <path d="M38 215v-48h44v48z" fill="#10263F" />
        <path d="M300 215v-62l40-34 40 34v62z" fill="#FFF" />
        <path d="M292 156l48-42 48 42" fill="none" stroke="#FF6B2C" strokeWidth="9" strokeLinejoin="round" />
        <rect x="346" y="172" width="22" height="43" rx="3" fill="#17314D" />
        <rect y="215" width="400" height="6" rx="3" fill="#C5D2E0" />
        <g style={move(s.rider)}>
          <path d="M16 200l18-22h24l16 22" fill="none" stroke="#7CF2C4" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 176l8-26 18 14 8 8" fill="none" stroke="#FFF" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="50" cy="137" r="11" fill="#FF6B2C" />
          {[16, 74].map((cx) => (
            <g key={cx} className={moving ? "spin" : ""}>
              <circle cx={cx} cy="201" r="13" fill="#0A1B2E" stroke="#FFF" strokeWidth="4" />
              <path d={`M${cx - 9} 201h18`} stroke="#FFF" strokeWidth="2" />
            </g>
          ))}
        </g>
        <g style={move(s.x, s.y)}>
          <rect width="24" height="19" rx="3" fill="#FF6B2C" />
          <path d="M12 0v19M0 7h24" stroke="#0A1B2E" strokeWidth="2" />
        </g>
        <path d="M372 190l6 6 12-14" fill="none" stroke="#7CF2C4" strokeWidth="5" opacity={at === 4 ? 1 : 0} />
      </svg>
      <div className="mt-3 flex gap-1.5">
        {steps.map((x, i) => (
          <button key={x.name} onClick={() => { setAt(i); setPlaying(false); }} aria-label={x.name} aria-current={i === at ? "step" : undefined} className="flex-1 py-3">
            <span className={`block h-1.5 rounded-full ${i <= at ? "bg-[#FF6B2C]" : "bg-white/20"}`} />
          </button>
        ))}
      </div>
      <button onClick={() => setPlaying(!playing)} className="text-sm text-[#C5D2E0] underline">{playing ? "Pause" : "Play"} the journey</button>
    </div>
  );
}
