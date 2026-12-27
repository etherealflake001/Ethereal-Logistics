"use client";

import { useEffect, useState } from "react";

const get = (k: string) => document.cookie.match(new RegExp(`(?:^|; )${k}=([^;]*)`))?.[1];

export default function HeroTrack() {
  const [last, setLast] = useState("");
  const [going, setGoing] = useState(false);
  useEffect(() => {
    const read = () => setLast(decodeURIComponent(get("eth_last") ?? ""));
    read();
    window.addEventListener("eth-consent", read);
    return () => window.removeEventListener("eth-consent", read);
  }, []);

  return (
    <div className="mt-8 max-w-md">
      <form action="/track" className="flex gap-2" onSubmit={(e) => {
        const id = String(new FormData(e.currentTarget).get("id")).trim();
        if (get("eth_consent") === "all") document.cookie = `eth_last=${encodeURIComponent(id)}; max-age=2592000; path=/; samesite=lax`;
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        e.preventDefault();
        const form = e.currentTarget;
        setGoing(true);
        setTimeout(() => form.submit(), 700);
      }}>
        <input name="id" required aria-label="Tracking ID" placeholder="Tracking ID" className="field !rounded-full" />
        <button className="btn relative overflow-hidden" disabled={going}>
          <span className={going ? "opacity-0" : ""}>Track</span>
          {going && (
            <svg viewBox="0 0 32 20" className="zoom" aria-hidden="true" fill="none" stroke="#1D1D1F" strokeWidth="2" strokeLinecap="round">
              <circle cx="7" cy="15" r="3.5" /><circle cx="25" cy="15" r="3.5" /><path d="M7 15l6-6h7l5 6M13 9l4 6h4M20 9l-1-4h3" />
              <rect x="6" y="4" width="6" height="5" fill="#1D1D1F" />
            </svg>
          )}
        </button>
      </form>
      {last && <a className="mt-3 inline-block text-sm underline" href={`/track?id=${encodeURIComponent(last)}`}>Track {last} again</a>}
    </div>
  );
}
