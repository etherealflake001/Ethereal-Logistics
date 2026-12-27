// Test version: free OpenStreetMap geocoding. Distance is the straight line x 1.3 to estimate the road.
// Swap this file for Google Maps Distance Matrix when you want road distance.
const ROAD_FACTOR = 1.3;

async function search(q: string) {
  const country = process.env.GEOCODE_COUNTRY ?? "ng";
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=${country}&q=${encodeURIComponent(q)}`;
  const res = await fetch(url, { headers: { "User-Agent": "EtherealLogistics/1.0" }, cache: "no-store" });
  if (!res.ok) throw new Error("Address lookup is unavailable right now. Try again in a moment.");
  const [hit] = (await res.json()) as { lat: string; lon: string }[];
  return hit ? { lat: Number(hit.lat), lon: Number(hit.lon) } : null;
}

// The free map misses many house numbers and small streets, so fall back to the street, then the area.
async function geocode(q: string) {
  // People often leave out commas, so add them after words like Road or Layout.
  const spaced = q.includes(",") ? q : q.replace(/\b(road|rd|street|avenue|close|crescent|lane|layout|estate)\b\.?\s+/gi, "$1, ");
  const parts = spaced.split(",").map((x) => x.trim()).filter(Boolean);
  const tries = [q, q.replace(/^\s*(no\.?\s*)?\d+[a-z]?[\s,]+/i, "")];
  // Keep at least two parts (area and city), so the price is never based on a whole city alone.
  for (let i = 1; i <= parts.length - 2; i++) tries.push(parts.slice(i).join(", "));
  let first = true;
  for (const t of new Set(tries.filter(Boolean))) {
    if (!first) await new Promise((r) => setTimeout(r, 1100)); // one request a second
    first = false;
    const hit = await search(t);
    if (hit) return hit;
  }
  throw new Error(`We could not find "${q}". Tap “Pin it on the map” under that address and mark the spot.`);
}

function fromPin(pin?: string) {
  const [lat, lon] = (pin ?? "").split(",").map(Number);
  return pin && Math.abs(lat) <= 90 && Math.abs(lon) <= 180 ? { lat, lon } : null;
}

export async function routeInfo(a: string, b: string, pinA?: string, pinB?: string) {
  const from = fromPin(pinA) ?? (await geocode(a));
  const to = fromPin(pinB) ?? (await geocode(b)); // one at a time, per Nominatim usage rules
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(to.lat - from.lat);
  const dLon = rad(to.lon - from.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(from.lat)) * Math.cos(rad(to.lat)) * Math.sin(dLon / 2) ** 2;
  const km = Math.max(1, Math.round(2 * 6371 * Math.asin(Math.sqrt(h)) * ROAD_FACTOR * 10) / 10);
  return { km, from, to };
}
