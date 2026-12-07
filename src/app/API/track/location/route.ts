import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { liveData } from "@/lib/live";

export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("id")?.trim().toUpperCase() ?? "";
  const s = await db.shipment.findUnique({ where: { trackingId: id } });
  if (!s) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(liveData(s), { headers: { "Cache-Control": "no-store" } });
}
