import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { verifyTransaction } from "@/lib/paystack";

export async function POST(req: Request) {
  const raw = await req.text();
  const sig = Buffer.from(req.headers.get("x-paystack-signature") ?? "");
  const expected = Buffer.from(
    createHmac("sha512", process.env.PAYSTACK_SECRET_KEY ?? "").update(raw).digest("hex"),
  );
  if (sig.length !== expected.length || !timingSafeEqual(sig, expected))
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });

  const event = JSON.parse(raw) as { event: string; data: { reference: string } };
  if (event.event !== "charge.success") return NextResponse.json({ ok: true });

  const payment = await db.payment.findUnique({ where: { reference: event.data.reference } });
  if (!payment) return NextResponse.json({ ok: true });

  // Ask Paystack directly before trusting the event.
  const tx = await verifyTransaction(payment.reference);
  if (tx?.status !== "success" || tx.amount !== payment.amount)
    return NextResponse.json({ error: "Verification failed" }, { status: 400 });

  // Only the first delivery flips the status. Repeats find nothing to update.
  await db.$transaction(async (t) => {
    const first = await t.payment.updateMany({
      where: { id: payment.id, status: "PENDING" },
      data: { status: "SUCCESS", paidAt: new Date() },
    });
    if (first.count === 1)
      await t.shipment.updateMany({
        where: { id: payment.shipmentId, status: "PENDING_PAYMENT" },
        data: { status: "PAID" },
      });
  });
  return NextResponse.json({ ok: true });
}
