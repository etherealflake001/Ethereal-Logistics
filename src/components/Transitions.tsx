"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// A short animation plays before these pages open.
const SCENES: Record<string, { text: string; path: string }> = {
  "/book?type=international": { text: "Taking off", path: "M22 12 14 10 9 2H7l2 8H5L3 7H1l2 5-2 5h2l2-3h4l-2 8h2l5-8z" },
  "/book": { text: "Packing it up", path: "M12 2 2 7v10l10 5 10-5V7zM12 4.3 18.5 7.5 12 10.700 5.500 7.500zM4 9.200l7 3.500v6.800l-7-3.500z" },
  "/track": { text: "Finding your parcel", path: "M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.500a2.500 2.500 0 1 1 0-5 2.500 2.500 0 0 1 0 5z" },
};

export default function Transitions() {
  const router = useRouter();
  const [key, setKey] = useState("");
  useEffect(() => {
    let timer = 0;
    const onClick = (e: MouseEvent) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const href = (e.target as Element).closest("a")?.getAttribute("href") ?? "";
      if (!SCENES[href] || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      setKey(href);
      clearTimeout(timer);
      timer = window.setTimeout(() => { router.push(href); setKey(""); }, 900);
    };
    window.addEventListener("click", onClick, true);
    return () => { window.removeEventListener("click", onClick, true); clearTimeout(timer); };
  }, [router]);

  const scene = SCENES[key];
  if (!scene) return null;
  return (
    <div role="status" className="veil fixed inset-0 z-[60] grid place-content-center overflow-hidden bg-[#1D1D1F] text-center text-white">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="#FF6B2C" className={`mx-auto h-24 w-24 ${key.includes("international") ? "takeoff" : "bounce-in"}`}><path d={scene.path} /></svg>
      <p className="mt-4 text-xl font-semibold">{scene.text}</p>
    </div>
  );
}
