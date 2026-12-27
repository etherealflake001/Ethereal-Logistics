"use client";

import { useEffect } from "react";

export default function KeepAlive() {
  useEffect(() => {
    const ping = async () => {
      if (document.visibilityState !== "visible") return;
      const res = await fetch("/api/auth/ping", { method: "POST" }).catch(() => null);
      if (res?.status === 401) location.assign("/login");
    };
    ping();
    const timer = setInterval(ping, 60_000);
    document.addEventListener("visibilitychange", ping);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", ping); };
  }, []);
  return null;
}
