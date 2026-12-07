"use client";

import { useEffect, useRef, useState } from "react";

export default function ShareLocation({ trackingId }: { trackingId: string }) {
  const [on, setOn] = useState(false);
  const [msg, setMsg] = useState("");
  const last = useRef(0);

  useEffect(() => {
    if (!on) return;
    if (!navigator.geolocation) {
      setMsg("This phone does not support location sharing.");
      setOn(false);
      return;
    }
    let lock: WakeLockSentinel | null = null;
    navigator.wakeLock?.request("screen").then((l) => (lock = l)).catch(() => {});
    const watch = navigator.geolocation.watchPosition(
      async (pos) => {
        if (Date.now() - last.current < 5000) return;
        last.current = Date.now();
        const res = await fetch("/api/rider/location", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ trackingId, lat: pos.coords.latitude, lon: pos.coords.longitude }),
        }).catch(() => null);
        setMsg(res?.ok ? "Location sent." : "Could not send your location. Check the job status.");
      },
      (err) => {
        setMsg(err.code === 1 ? "Allow location access in your browser settings." : "Could not get your location.");
        setOn(false);
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 },
    );
    return () => {
      navigator.geolocation.clearWatch(watch);
      lock?.release();
    };
  }, [on, trackingId]);

  return (
    <div className="mt-4">
      <button onClick={() => setOn(!on)} className={on ? "btn w-full" : "btn-ghost w-full"}>
        {on ? "Stop sharing location" : "Start sharing location"}
      </button>
      {on && <p className="mt-2 text-sm text-dim">Keep this screen open while you ride.</p>}
      {msg && <p className="mt-1 text-sm text-dim">{msg}</p>}
    </div>
  );
}
