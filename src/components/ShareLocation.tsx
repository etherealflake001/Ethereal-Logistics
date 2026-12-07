
"use client";

import { useEffect, useRef, useState } from "react";

type ShareState = "off" | "starting" | "sharing" | "error";

export default function ShareLocation({
  trackingId,
}: {
  trackingId: string;
}) {
  const [on, setOn] = useState(false);
  const [state, setState] = useState<ShareState>("off");
  const [msg, setMsg] = useState("");
  const lastSent = useRef(0);
  const sending = useRef(false);

  useEffect(() => {
    if (!on) {
      setState("off");
      return;
    }

    if (!navigator.geolocation) {
      setMsg("This phone does not support location sharing.");
      setState("error");
      setOn(false);
      return;
    }

    let active = true;
    let watch: number | null = null;
    let lock: WakeLockSentinel | null = null;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;

    setState("starting");
    setMsg("Waiting for GPS location...");

    const sendLocation = async (lat: number, lon: number) => {
      if (!active || sending.current) return;

      const now = Date.now();
      if (now - lastSent.current < 5000) return;

      sending.current = true;

      try {
        const res = await fetch("/api/rider/location", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            trackingId,
            lat,
            lon,
          }),
        });

        if (!active) return;

        if (res.ok) {
          lastSent.current = now;
          setState("sharing");
          setMsg("Your live location is being shared.");
        } else {
          const data = await res.json().catch(() => ({}));

          setState("error");
          setMsg(
            data.error === "Not allowed"
              ? "Your session has expired. Please log in again."
              : "Location could not be saved. Check your delivery status."
          );
        }
      } catch {
        if (active) {
          setState("error");
          setMsg("Network issue. Retrying when your GPS updates.");
        }
      } finally {
        sending.current = false;
      }
    };

    const startWakeLock = async () => {
      try {
        if ("wakeLock" in navigator) {
          lock = await navigator.wakeLock.request("screen");
        }
      } catch {
        // Wake Lock is optional.
      }
    };

    startWakeLock();

    watch = navigator.geolocation.watchPosition(
      (pos) => {
        if (!active) return;

        setMsg("GPS location detected. Sending update...");

        void sendLocation(
          pos.coords.latitude,
          pos.coords.longitude
        );
      },
      (err) => {
        if (!active) return;

        if (err.code === 1) {
          setState("error");
          setMsg("Location permission denied. Allow location access in browser settings.");
          setOn(false);
        } else if (err.code === 2) {
          setState("error");
          setMsg("GPS location unavailable. Checking again...");
        } else {
          setState("error");
          setMsg("GPS timed out. Waiting for another location update...");
        }
      },
      {
        enableHighAccuracy: true,
        maximumAge: 5000,
        timeout: 20000,
      }
    );

    return () => {
      active = false;

      if (watch !== null) {
        navigator.geolocation.clearWatch(watch);
      }

      if (retryTimer) {
        clearTimeout(retryTimer);
      }

      void lock?.release().catch(() => {});
      sending.current = false;
    };
  }, [on, trackingId]);

  const toggleSharing = () => {
    if (on) {
      setOn(false);
      setMsg("Location sharing stopped.");
      setState("off");
      return;
    }

    lastSent.current = 0;
    setMsg("");
    setOn(true);
  };

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={toggleSharing}
        className={on ? "btn w-full" : "btn-ghost w-full"}
      >
        {on ? "Stop sharing location" : "Start sharing location"}
      </button>

      {on && (
        <p className="mt-2 text-sm text-dim">
          Keep this screen open while you ride. Your GPS location
          updates automatically.
        </p>
      )}

      {msg && (
        <p
          role="status"
          aria-live="polite"
          className="mt-2 text-sm text-dim"
        >
          {state === "sharing" ? "● " : ""}
          {msg}
        </p>
      )}
    </div>
  );
    }
