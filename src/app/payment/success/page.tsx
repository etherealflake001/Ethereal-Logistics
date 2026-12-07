import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import AutoRefresh from "@/components/AutoRefresh";

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ reference?: string; trxref?: string }>;
}) {
  const q = await searchParams;
  const ref = q.reference ?? q.trxref ?? "";
  const payment = ref ? await db.payment.findUnique({ where: { reference: ref }, include: { shipment: true } }) : null;
  if (!payment) notFound();
  const s = payment.shipment;
  const confirmed = s.status !== "PENDING_PAYMENT";

  return (
    <div className="mx-auto max-w-lg">
      {confirmed ? (
        <>
          <h1 className="text-4xl font-bold">Payment received</h1>
          <p className="mt-4">Your booking is confirmed. Keep this tracking ID to follow your parcel.</p>
          <p className="mt-6 font-display text-5xl font-bold text-white">{s.trackingId}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/track?id=${s.trackingId}`} className="btn">Track this parcel</Link>
            <Link href="/dashboard" className="btn-ghost">My bookings</Link>
          </div>
        </>
      ) : (
        <>
          <AutoRefresh />
          <h1 className="text-4xl font-bold">Confirming your payment</h1>
          <p className="mt-4">This usually takes a few seconds and this page updates by itself.</p>
          <p className="mt-4 text-sm text-dim">
            If you were charged and this does not change within a few minutes, contact us with the tracking ID {s.trackingId}.
          </p>
        </>
      )}
    </div>
  );
}
