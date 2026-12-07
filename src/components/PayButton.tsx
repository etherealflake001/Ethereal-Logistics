"use client";

import { useState } from "react";

export default function PayButton({ trackingId, label }: { trackingId: string; label: string }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function pay() {
    setBusy(true);
    setErr("");
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ trackingId }),
    });
    const data = await res.json().catch(() => ({}));
    if (data.url) window.location.href = data.url;
    else {
      setErr(data.error ?? "Could not start the payment. Try again.");
      setBusy(false);
    }
  }

  return (
    <div>
      <button onClick={pay} disabled={busy} className="btn w-full">
        {busy ? "Opening Paystack" : `Pay ${label} with Paystack`}
      </button>
      {err && <p role="alert" className="mt-3 border border-brand px-3 py-2 text-sm text-white">{err}</p>}
    </div>
  );
}
