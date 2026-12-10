"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap, Marker, Polyline } from "leaflet";
import "leaflet/dist/leaflet.css";
import type { LiveData } from "@/lib/live";

type Leaflet = typeof import("leaflet");
type Pt = { lat: number; lon: number } | null;
type LL = [number, number];

const OLIVE = "#173B38";
const GOLD = "#E9AD35";
const GLIDE_MS = 1600; // how long the parcel takes to slide to each new position
const MAX_TRAIL = 200;

const reduceMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function LiveMap({ trackingId, initial }: { trackingId: string; initial: LiveData }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const lib = useRef<Leaflet | null>(null);

  const rider = useRef<Marker | null>(null); // the gold parcel marker
  const trail = useRef<Polyline | null>(null); // where the parcel has been (this visit)
  const ahead = useRef<Polyline | null>(null); // flowing dots from the parcel to the drop-off
  const plan = useRef<Polyline | null>(null); // faint pickup to drop-off line before tracking starts

  const points = useRef<LL[]>([]); // pickup and drop-off
  const drop = useRef<LL | null>(null);
  const shown = useRef<LL | null>(null); // where the marker is drawn right now
  const trailPts = useRef<LL[]>([]);
  const frame = useRef<number | null>(null);
  const userMoved = useRef(false);

  const [data, setData] = useState(initial);

  function keepInView(at: LL) {
    const m = map.current;
    if (!m || userMoved.current) return;
    if (!m.getBounds().pad(-0.15).contains(at)) {
      m.panTo(at, { animate: !reduceMotion(), duration: 1 });
    }
  }

  // Slide the parcel from where it is drawn to the new position.
  function glide(to: LL) {
    const from = shown.current ?? to;
    if (from[0] === to[0] && from[1] === to[1]) return;

    if (frame.current !== null) {
      cancelAnimationFrame(frame.current);
      frame.current = null;
      trailPts.current.push(from); // keep the trail continuous if an update arrives mid-slide
    }

    const start = performance.now();
    const duration = reduceMotion() ? 0 : GLIDE_MS;

    const step = (now: number) => {
      const t = duration === 0 ? 1 : Math.min(1, (now - start) / duration);
      const e = 1 - Math.pow(1 - t, 3); // ease out: quick start, soft landing
      const cur: LL = [from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e];

      shown.current = cur;
      rider.current?.setLatLng(cur);
      trail.current?.setLatLngs([...trailPts.current, cur]);
      ahead.current?.setLatLngs(drop.current ? [cur, drop.current] : [cur, cur]);

      if (t < 1) {
        frame.current = requestAnimationFrame(step);
      } else {
        frame.current = null;
        trailPts.current.push(to);
        if (trailPts.current.length > MAX_TRAIL) trailPts.current.shift();
      }
    };

    frame.current = requestAnimationFrame(step);
    keepInView(to);
  }

  function sync(d: LiveData) {
    const L = lib.current;
    const m = map.current;
    if (!L || !m || !d.rider) return;
    const to: LL = [d.rider.lat, d.rider.lon];

    if (rider.current) {
      glide(to);
      return;
    }

    // First location for this visit: place the parcel and fly the camera to frame the whole trip.
    plan.current?.remove();
    plan.current = null;

    trailPts.current = [to];
    trail.current = L.polyline([to], {
      color: OLIVE,
      weight: 4,
      opacity: 0.85,
      lineCap: "round",
      lineJoin: "round",
    }).addTo(m);

    if (drop.current) {
      ahead.current = L.polyline([to, drop.current], {
        color: GOLD,
        weight: 5,
        opacity: 1,
        dashArray: "1 13",
        lineCap: "round",
        className: "map-ahead",
      }).addTo(m);
    }

    rider.current = L.marker(to, {
      icon: L.divIcon({
        className: "rider-marker",
        html: "<span></span>",
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      }),
      keyboard: false,
      zIndexOffset: 1000,
    })
      .bindTooltip("Your parcel", { direction: "top", offset: [0, -14] })
      .addTo(m);

    shown.current = to;

    const bounds = L.latLngBounds([...points.current, to]);
    const frameIt = { padding: [40, 40] as [number, number], maxZoom: 16 };
    if (reduceMotion()) m.fitBounds(bounds, frameIt);
    else m.flyToBounds(bounds, { ...frameIt, duration: 1.4 });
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
      userMoved.current = false;
      m.on("dragstart", () => {
        userMoved.current = true; // stop following once the visitor moves the map themselves
      });

      const mark = (p: Pt, label: string, opts: Parameters<Leaflet["circleMarker"]>[1]) => {
        if (!p) return null;
        L.circleMarker([p.lat, p.lon], { ...opts, fillOpacity: 1 })
          .bindTooltip(label, { direction: "top", offset: [0, -8] })
          .addTo(m);
        points.current.push([p.lat, p.lon]);
        return [p.lat, p.lon] as LL;
      };

      const pickup = mark(initial.pickup, "Pickup", { radius: 7, color: "#ffffff", weight: 3, fillColor: OLIVE });
      drop.current = mark(initial.drop, "Drop-off", { radius: 10, color: GOLD, weight: 4, fillColor: "#ffffff" });

      if (pickup && drop.current) {
        plan.current = L.polyline([pickup, drop.current], {
          color: OLIVE,
          weight: 2,
          opacity: 0.35,
          dashArray: "4 8",
        }).addTo(m);
      }

      if (points.current.length) m.fitBounds(L.latLngBounds(points.current), { padding: [40, 40], maxZoom: 16 });
      map.current = m;
      lib.current = L;
      sync(initial);
    })();

    return () => {
      dead = true;
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
      map.current?.remove();
      map.current = null;
      rider.current = null;
      trail.current = null;
      ahead.current = null;
      plan.current = null;
      shown.current = null;
      trailPts.current = [];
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
      <div className="relative overflow-hidden rounded-2xl border border-[#173B38]/10 bg-[#E9E6D8]">
        <div ref={box} className="h-80 w-full sm:h-[26rem]" />

        {data.live && !data.rider && (
          <div className="pointer-events-none absolute left-3 top-3 z-[1000] flex items-center gap-2 rounded-full bg-[#173B38] px-4 py-2 text-xs font-semibold text-[#F5F3EA] shadow-lg">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#E9AD35]" />
            Waiting for the rider's location
          </div>
        )}
      </div>

      {!data.live ? (
        <p className="mt-3 text-sm text-[#65736A]">This delivery is complete.</p>
      ) : (
        <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#65736A]">
          <li className="flex items-center gap-2">
            <span className="h-3.5 w-3.5 rounded-full border-[3px] border-[#173B38] bg-[#E9AD35]" />
            Your parcel, updating every few seconds
          </li>
          <li className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#173B38]" />
            Pickup
          </li>
          <li className="flex items-center gap-2">
            <span className="h-3.5 w-3.5 rounded-full border-[3px] border-[#E9AD35] bg-white" />
            Drop-off
          </li>
        </ul>
      )}
    </div>
  );
}
