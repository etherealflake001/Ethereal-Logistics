// Test version: free OpenStreetMap geocoding. Distance is the straight line x 1.3 to estimate the road.
// Swap this file for Google Maps Distance Matrix when you want road distance.
const ROAD_FACTOR = 1.3;

async function geocode(q: string) {
  const country = process.env.GEOCODE_COUNTRY ?? "ng";
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=${country}&q=${encodeURIComponent(q)}`;
  const res = await fetch(url, { headers: { "User-Agent": "EtherealLogistics/1.0" }, cache: "no-store" });
  if (!res.ok) throw new Error("Address lookup is unavailable right now. Try again in a moment.");
  const [hit] = (await res.json()) as { lat: string; lon: string }[];
  if (!hit) throw new Error(`We could not find "${q}". Add the city or a nearby landmark.`);
  return { lat: Number(hit.lat), lon: Number(hit.lon) };
}

export async function routeInfo(a: string, b: string) {
  const from = await geocode(a);
  const to = await geocode(b); // one at a time, per Nominatim usage rules
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(to.lat - from.lat);
  const dLon = rad(to.lon - from.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(from.lat)) * Math.cos(rad(to.lat)) * Math.sin(dLon / 2) ** 2;
  const km = Math.max(1, Math.round(2 * 6371 * Math.asin(Math.sqrt(h)) * ROAD_FACTOR * 10) / 10);
  return { km, from, to };
}
