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
          <svg viewBox="0 0 80 80" className="mb-4 h-24 w-24" aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path className="draw" pathLength={1} d="M14 30l26-13 26 13v28L40 71 14 58zM14 30l26 13 26-13M40 43v28" stroke="#FF6B2C" strokeWidth="4" />
            <circle className="tick-bg" cx="60" cy="20" r="15" fill="#25A56A" />
            <path className="draw draw-late" pathLength={1} d="M53 20l5 5 9-10" stroke="#fff" strokeWidth="4" />
          </svg>
          <h1 className="text-4xl font-bold">Payment received</h1>
          <p className="mt-4">Your booking is confirmed. Keep this tracking ID to follow your parcel.</p>
          <p className="mt-6 font-display text-5xl font-bold text-brand">{s.trackingId}</p>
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
