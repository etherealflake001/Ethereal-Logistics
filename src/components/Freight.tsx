"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const modes = [
  { name: "Land", text: "Road delivery across town, between states and over borders." },
  { name: "Sea", text: "Ocean freight for heavy or bulky goods going overseas." },
  { name: "Air", text: "Air freight when your international shipment is urgent." },
];

const css = `
.fx{animation:2s linear infinite}
.fx-road{animation-name:fx-road;animation-duration:.6s}
.fx-wave{animation-name:fx-wave}
.fx-pass{animation-name:fx-pass;animation-duration:6s}
.fx-bob{animation:fx-bob 2.4s ease-in-out infinite alternate}
.fx-wheel{animation-name:fx-spin;animation-duration:.8s;transform-box:fill-box;transform-origin:center}
@keyframes fx-road{to{transform:translateX(-60px)}}
@keyframes fx-wave{to{transform:translateX(-80px)}}
@keyframes fx-pass{from{transform:translateX(480px)}to{transform:translateX(-140px)}}
@keyframes fx-bob{from{transform:translateY(-3px)}to{transform:translateY(4px)}}
@keyframes fx-spin{to{transform:rotate(360deg)}}
`;

function Cloud({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <g className="fx fx-pass" style={{ animationDelay: `${delay}s` }}>
      <path transform={`translate(${x} ${y})`} d="M0 20a12 12 0 0 1 14-12 18 18 0 0 1 32 2 10 10 0 0 1 2 20H8A8 8 0 0 1 0 20Z" fill="#fff" opacity=".12" />
    </g>
  );
}

const waves = (y: number) => `M-80 ${y}` + " q20 -10 40 0 t40 0".repeat(8);

function Scene({ mode }: { mode: string }) {
  return (
    <svg viewBox="0 0 460 220" className="pop w-full overflow-hidden" aria-hidden="true">
      <style>{css}</style>
      <Cloud x={0} y={20} delay={-1} />
      <Cloud x={0} y={60} delay={-4} />

      {mode === "Land" && (
        <>
          <g className="fx-bob" style={{ animationDuration: ".4s" }}>
            <rect x="120" y="80" width="150" height="80" rx="8" fill="#fff" />
            <rect x="175" y="102" width="40" height="36" rx="4" fill="#FF6B2C" />
            <path d="M195 102v36" stroke="#E95D25" strokeWidth="5" />
            <path d="M276 102h36l26 30v28h-62Z" fill="#FF6B2C" />
            <path d="M286 110h22l17 21h-39Z" fill="#1D1D1F" />
          </g>
          {[155, 195, 308].map((x) => (
            <g key={x} className="fx fx-wheel">
              <circle cx={x} cy="164" r="17" fill="#1D1D1F" stroke="#D9DCE0" strokeWidth="6" />
              <path d={`M${x - 12} 164h24M${x} 152v24`} stroke="#D9DCE0" strokeWidth="3" />
            </g>
          ))}
          <path d="M0 185H460" stroke="#515154" strokeWidth="3" />
          <path className="fx fx-road" d="M0 202H540" stroke="#515154" strokeWidth="4" strokeDasharray="30 30" />
        </>
      )}

      {mode === "Sea" && (
        <>
          <g className="fx-bob">
            {[140, 182, 224].map((x, n) => (
              <rect key={x} x={x} y="118" width="38" height="30" rx="3" fill={n === 1 ? "#FF6B2C" : "#D9DCE0"} />
            ))}
            <rect x="161" y="86" width="38" height="30" rx="3" fill="#D9DCE0" />
            <path d="M288 90h32v58h-32Z" fill="#fff" />
            <path d="M295 100h18" stroke="#1D1D1F" strokeWidth="7" />
            <path d="M100 148h260l-30 40H125Z" fill="#fff" />
            <path d="M108 160h243" stroke="#FF6B2C" strokeWidth="6" />
          </g>
          <path className="fx fx-wave" d={waves(182) + " V220 H-80Z"} fill="#1D1D1F" stroke="#D9DCE0" strokeWidth="3" />
          <path className="fx fx-wave" style={{ animationDuration: "3s" }} d={waves(204)} fill="none" stroke="#515154" strokeWidth="3" />
        </>
      )}

      {mode === "Air" && (
        <>
          <path className="fx fx-road" d="M0 118H540M0 140H540" stroke="#515154" strokeWidth="3" strokeDasharray="30 30" opacity=".6" />
          <g className="fx-bob">
            <path d="M210 112 170 60h24l66 52Z" fill="#D9DCE0" />
            <path d="M120 112h220q42 4 42 18t-42 16H160q-30-6-40-34Z" fill="#fff" />
            <path d="M122 114 100 70h24l40 44Z" fill="#FF6B2C" />
            <path d="M225 132h50l-62 62h-26Z" fill="#FF6B2C" />
            <path d="M344 122h20" stroke="#1D1D1F" strokeWidth="8" strokeLinecap="round" />
            <path d="M190 125h130" stroke="#1D1D1F" strokeWidth="5" strokeDasharray="1 14" strokeLinecap="round" />
          </g>
          <Cloud x={0} y={170} delay={-2} />
        </>
      )}
    </svg>
  );
}

export default function Freight() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const m = modes[i];

  // Moves Land > Sea > Air every 5s until a button is clicked
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % modes.length), 5000);
    return () => clearInterval(t);
  }, [auto]);
  return (
    <section className="bleed bg-[#1D1D1F] text-white">
      <div className="wrap grid items-center gap-8 py-20 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-bold sm:text-5xl">Land, sea and air.</h2>
          <div className="mt-8 flex gap-2">
            {modes.map((x, n) => (
              <button key={x.name} aria-pressed={n === i} onClick={() => { setAuto(false); setI(n); }} className={`rounded-full px-6 py-2.5 font-semibold ${n === i ? "bg-white text-[#1D1D1F]" : "bg-white/10"}`}>{x.name}</button>
            ))}
          </div>
          <p key={m.name} className="pop mt-6 max-w-sm text-lg text-[#D2D2D7]">{m.text}</p>
          <Link href="/book?type=international" className="btn mt-6">Ask for an international quote</Link>
        </div>
        <Scene key={m.name} mode={m.name} />
      </div>
    </section>
  );
}
