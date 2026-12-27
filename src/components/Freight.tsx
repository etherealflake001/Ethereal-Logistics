"use client";

import { useState } from "react";
import Link from "next/link";

const modes = [
  { name: "Land", text: "Road delivery across town, between states and over borders.", path: "M30 130 C130 130 160 70 250 90 S370 60 430 60" },
  { name: "Sea", text: "Ocean freight for heavy or bulky goods going overseas.", path: "M30 110 q50 -40 100 0 t100 0 t100 0 t100 0" },
  { name: "Air", text: "Air freight when your international shipment is urgent.", path: "M30 140 Q230 -50 430 110" },
];

export default function Freight() {
  const [i, setI] = useState(0);
  const m = modes[i];
  return (
    <section className="bleed bg-[#1D1D1F] text-white">
      <div className="wrap grid items-center gap-8 py-20 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-bold sm:text-5xl">Land, sea and air.</h2>
          <div className="mt-8 flex gap-2">
            {modes.map((x, n) => (
              <button key={x.name} aria-pressed={n === i} onClick={() => setI(n)} className={`rounded-full px-6 py-2.5 font-semibold ${n === i ? "bg-white text-[#1D1D1F]" : "bg-white/10"}`}>{x.name}</button>
            ))}
          </div>
          <p key={m.name} className="pop mt-6 max-w-sm text-lg text-[#D2D2D7]">{m.text}</p>
          <Link href="/book?type=international" className="btn mt-6">Ask for an international quote</Link>
        </div>
        <svg key={i} viewBox="0 0 460 180" className="w-full" aria-hidden="true">
          <path d={m.path} fill="none" stroke="#515154" strokeWidth="3" strokeDasharray="6 8" />
          <g fill="#FF6B2C">
            {m.name === "Air" ? <path d="M16 0 4 3 -4 15H-9L-5 3 -13 2 -17 7H-20L-18 0 -20 -7H-17L-13 -2 -5 -3 -9 -15H-4L4 -3Z" /> : <circle r="9" />}
            <animateMotion dur="4s" repeatCount="indefinite" rotate="auto" path={m.path} />
          </g>
        </svg>
      </div>
    </section>
  );
}
