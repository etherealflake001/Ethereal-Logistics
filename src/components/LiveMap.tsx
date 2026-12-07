"use client";

import { useEffect, useRef, useState } from "react";
import type { CircleMarker, Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import type { LiveData } from "@/lib/live";

type Leaflet = typeof import("leaflet");
type Pt = { lat: number; lon: number } | null;

export default function LiveMap({ trackingId, initial }: { trackingId: string; initial: LiveData }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const lib = useRef<Leaflet | null>(null);
  const rider = useRef<CircleMarker | null>(null);
  const points = useRef<[number, number][]>([]);
  const [data, setData] = useState(initial);

  function sync(d: LiveData) {
    const L = lib.current;
    const m = map.current;
    if (!L || !m || !d.rider) return;
    const at: [number, number] = [d.rider.lat, d.rider.lon];
    if (rider.current) {
      rider.current.setLatLng(at);
      return;
    }
    rider.current = L.circleMarker(at, { radius: 10, color: "#ffffff", weight: 3, fillColor: "#d91e2a", fillOpacity: 1 }).addTo(m);
    m.fitBounds(L.latLngBounds([...points.current, at]), { padding: [40, 40], maxZoom: 16 });
  }

  useEffect(() => {
    let dead = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (dead || !box.current) return;
      const m = L.map(box.current).setView([6.4584, 7.5464], 12);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: "© OpenStreetMap contributors",
      }).addTo(m);
      points.current = [];
      const mark = (p: Pt, color: string, fill: string, radius: number) => {
        if (!p) return;
        L.circleMarker([p.lat, p.lon], { radius, color, weight: 3, fillColor: fill, fillOpacity: 1 }).addTo(m);
        points.current.push([p.lat, p.lon]);
      };
      mark(initial.pickup, "#c0c4cc", "#c0c4cc", 7);
      mark(initial.drop, "#ffffff", "#000000", 9);
      if (points.current.length) m.fitBounds(L.latLngBounds(points.current), { padding: [40, 40], maxZoom: 16 });
      map.current = m;
      lib.current = L;
      sync(initial);
    })();
    return () => {
      dead = true;
      map.current?.remove();
      map.current = null;
      rider.current = null;
    };
  }, []);

  useEffect(() => {
    const t = setInterval(async () => {
      try {
        const res = await fetch(`/api/track/location?id=${encodeURIComponent(trackingId)}`, { cache: "no-store" });
        if (res.ok) setData(await res.json());
      } catch {}
    }, 5000);
    return () => clearInterval(t);
  }, [trackingId]);

  useEffect(() => sync(data), [data]);

  return (
    <div>
      <div className="dark-tiles">
        <div ref={box} className="h-80 w-full border border-line bg-black" />
      </div>
      <p className="mt-2 text-sm text-dim">
        {!data.live
          ? "This delivery is complete."
          : data.rider
            ? "Red dot: your parcel, updating every few seconds. Silver dot: pickup. White ring: drop-off."
            : "Waiting for the rider's location."}
      </p>
    </div>
  );
}
