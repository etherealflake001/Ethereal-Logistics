"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";

export default function PinPicker({ name, label }: { name: string; label: string }) {
  const [open, setOpen] = useState(false);
  const [pin, setPin] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const saved = useRef("");

  useEffect(() => {
    if (!open || !box.current) return;
    const el = box.current;
    let gone = false;
    let remove = () => {};
    import("leaflet").then((L) => {
      if (gone) return;
      const start = saved.current ? (saved.current.split(",").map(Number) as [number, number]) : null;
      const map = L.map(el).setView(start ?? [9.08, 8.68], start ? 16 : 6);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap", maxZoom: 19 }).addTo(map);
      const dot = L.circleMarker(start ?? [0, 0], { radius: 10, color: "#1D1D1F", fillColor: "#FF6B2C", fillOpacity: 1 });
      if (start) dot.addTo(map);
      const set = (lat: number, lng: number) => {
        dot.setLatLng([lat, lng]).addTo(map);
        saved.current = `${lat.toFixed(6)},${lng.toFixed(6)}`;
        setPin(saved.current);
      };
      map.on("click", (e) => set(e.latlng.lat, e.latlng.lng));
      map.on("locationfound", (e) => set(e.latlng.lat, e.latlng.lng));
      const Locate = L.Control.extend({
        onAdd() {
          const b = L.DomUtil.create("button", "btn-ghost");
          b.type = "button";
          b.textContent = "Use my location";
          L.DomEvent.disableClickPropagation(b);
          b.onclick = () => map.locate({ setView: true, maxZoom: 17 });
          return b;
        },
      });
      new Locate({ position: "topright" }).addTo(map);
      remove = () => map.remove();
    });
    return () => { gone = true; remove(); };
  }, [open]);

  return (
    <div className="mt-2 text-sm">
      <input type="hidden" name={name} value={pin} />
      <button type="button" className="underline underline-offset-4" onClick={() => setOpen(!open)}>
        {open ? "Close map" : pin ? `${label} pin set. Change it` : `Can’t find it? Pin the ${label.toLowerCase()} on the map`}
      </button>
      {pin && <button type="button" className="ml-3 underline" onClick={() => { saved.current = ""; setPin(""); setOpen(false); }}>Remove pin</button>}
      {open && <div ref={box} className="relative z-0 mt-2 h-72 w-full rounded-2xl" />}
      {open && <p className="mt-1">Zoom in and tap the exact spot.</p>}
    </div>
  );
}
