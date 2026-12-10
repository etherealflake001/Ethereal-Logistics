
import { notFound, redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { naira, SERVICES, type ServiceKey } from "@/lib/pricing";
import PayButton from "@/components/PayButton";

export default async function PayPage({ params }: { params: Promise<{ trackingId: string }> }) {
  const { trackingId } = await params;
  const user = await requireUser();
  const s = await db.shipment.findUnique({ where: { trackingId } });
  if (!s || (s.userId !== user.id && user.role !== "STAFF")) notFound();
  if (s.status !== "PENDING_PAYMENT") redirect(`/track?id=${s.trackingId}`);

  const rows = [
    ["Tracking ID", s.trackingId],
    ["From", s.pickup],
    ["To", s.dropoff],
    ["Weight", `${s.weightKg} kg`],
    ["Service", SERVICES[s.service as ServiceKey]?.label ?? s.service],
    ["Distance", `${s.distanceKm} km`],
  ];

  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-[#D8D5C8] bg-[#F5F3EA] p-6 text-[#173B38] shadow-sm sm:p-8">
      <h1 className="text-4xl font-bold text-[#173B38]">
        Confirm and pay
      </h1>

      <dl className="mt-6 border-t border-[#D8D5C8]">
        {rows.map(([k, v]) => (
          <div
            key={k}
            className="flex justify-between gap-6 border-b border-[#D8D5C8] py-3"
          >
            <dt className="text-[#64736D]">{k}</dt>
            <dd className="text-right font-medium text-[#173B38]">{v}</dd>
          </div>
        ))}

        <div className="flex justify-between border-b border-[#D8D5C8] py-4">
          <dt className="font-semibold text-[#173B38]">Total</dt>
          <dd className="font-display text-3xl font-bold text-[#B98520]">
            {naira(s.price)}
          </dd>
        </div>
      </dl>

      <div className="mt-6">
        <PayButton trackingId={s.trackingId} label={naira(s.price)} />

        <p className="mt-3 text-sm leading-relaxed text-[#64736D]">
          Pay by card or bank transfer. You will return here when the payment is done.
        </p>
      </div>
    </div>
  );
}
