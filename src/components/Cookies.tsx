"use client";

import { useEffect, useState } from "react";

export default function Cookies() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(!document.cookie.includes("eth_consent="));
    const show = () => setOpen(true);
    window.addEventListener("eth-cookies", show);
    return () => window.removeEventListener("eth-cookies", show);
  }, []);

  function choose(v: "all" | "needed") {
    document.cookie = `eth_consent=${v}; max-age=15552000; path=/; samesite=lax`;
    if (v === "needed") document.cookie = "eth_last=; max-age=0; path=/";
    window.dispatchEvent(new Event("eth-consent"));
    setOpen(false);
  }
  if (!open) return null;
  return (
    <div role="region" aria-label="Cookie choices" className="pop fixed inset-x-3 bottom-3 z-50 mx-auto max-w-md rounded-3xl border border-line bg-white p-5 text-sm text-[#0A1B2E] shadow-2xl">
      <p><b>Cookies.</b> We need some to keep you signed in. With your permission, one more remembers the last parcel you tracked.</p>
      <div className="mt-4 flex gap-2">
        <button className="btn-ghost flex-1" onClick={() => choose("needed")}>Only needed</button>
        <button className="btn-ghost flex-1" onClick={() => choose("all")}>Allow</button>
      </div>
    </div>
  );
}
