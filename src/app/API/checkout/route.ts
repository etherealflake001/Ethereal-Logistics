import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getUser } from "@/lib/session";
import { initTransaction } from "@/lib/paystack";

export async function POST(req: Request) {
  const user = await getUser();
  if (!user) return NextResponse.json({ error: "Log in to continue." }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const s = await db.shipment.findUnique({ where: { trackingId: String(body.trackingId ?? "") } });
  if (!s || (s.userId !== user.id && user.role !== "STAFF"))
    return NextResponse.json({ error: "Shipment not found." }, { status: 404 });
  if (s.status !== "PENDING_PAYMENT")
    return NextResponse.json({ error: "This shipment is already paid." }, { status: 409 });

  const app = process.env.APP_URL ?? new URL(req.url).origin;
  const reference = `${s.trackingId}-${Date.now()}`;
  const amount = s.price * 100; // price is stored in naira, Paystack wants kobo
  try {
    await db.payment.create({ data: { reference, shipmentId: s.id, amount } });
    const url = await initTransaction({
      email: user.email,
      amountKobo: amount,
      reference,
      callbackUrl: `${app}/payment/success`,
      cancelUrl: `${app}/payment/cancel?id=${s.trackingId}`,
      metadata: { shipmentId: s.id, trackingId: s.trackingId },
    });
    return NextResponse.json({ url });
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 502 });
  }
}
