"use client";

import { useEffect, useState } from "react";

export default function Cookies() {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [remember, setRemember] = useState(false);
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
    <div role="region" aria-label="Cookie choices" className="pop fixed bottom-3 left-3 right-20 z-50 max-w-sm rounded-2xl border border-line bg-white p-3 text-xs text-[#1D1D1F] shadow-2xl">
      <p><b>Cookies.</b> Some keep you signed in. Allow one to remember your last parcel?</p>
      {custom && (
        <div className="pop mt-2 space-y-1">
          <label className="flex min-h-9 items-center gap-2"><input type="checkbox" checked disabled /> Sign-in cookies (always on)</label>
          <label className="flex min-h-9 items-center gap-2"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember my last tracking number</label>
          <button className="btn-ghost w-full" onClick={() => choose(remember ? "all" : "needed")}>Save my choice</button>
        </div>
      )}
      <div className="mt-2 flex gap-2">
        <button className="btn-ghost flex-1 !px-2" onClick={() => choose("needed")}>Decline</button>
        <button className="btn-ghost flex-1 !px-2" aria-expanded={custom} onClick={() => setCustom(!custom)}>Choose</button>
        <button className="btn flex-1 !px-2" onClick={() => choose("all")}>Allow</button>
      </div>
    </div>
  );
}
