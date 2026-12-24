"use client";

import { useEffect, useState } from "react";

const get = (k: string) => document.cookie.match(new RegExp(`(?:^|; )${k}=([^;]*)`))?.[1];

export default function HeroTrack() {
  const [last, setLast] = useState("");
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
      }}>
        <input name="id" required aria-label="Tracking ID" placeholder="Tracking ID" className="field !rounded-full" />
        <button className="btn">Track</button>
      </form>
      {last && <a className="mt-3 inline-block text-sm underline" href={`/track?id=${encodeURIComponent(last)}`}>Track {last} again</a>}
    </div>
  );
}
