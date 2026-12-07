import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getUser } from "@/lib/session";
import { LIVE } from "@/lib/live";

export async function POST(req: Request) {
  const user = await getUser();
  if (!user || user.role !== "RIDER") return NextResponse.json({ error: "Not allowed" }, { status: 403 });

  const b = await req.json().catch(() => ({}));
  const lat = Number(b.lat);
  const lon = Number(b.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180)
    return NextResponse.json({ error: "Bad location" }, { status: 400 });

  // Only the assigned rider, and only while the parcel is on the move.
  const r = await db.shipment.updateMany({
    where: { trackingId: String(b.trackingId ?? ""), riderId: user.id, status: { in: LIVE } },
    data: { lastLat: lat, lastLon: lon, lastSeenAt: new Date() },
  });
  return NextResponse.json({ ok: r.count === 1 }, { status: r.count === 1 ? 200 : 409 });
}
