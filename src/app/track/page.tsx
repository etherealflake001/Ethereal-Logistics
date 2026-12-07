import { db } from "@/lib/db";
import { LABEL } from "@/lib/status";
import { SERVICES, type ServiceKey } from "@/lib/pricing";
import { LIVE, liveData } from "@/lib/live";
import Timeline from "@/components/Timeline";
import LiveMap from "@/components/LiveMap";
import AutoRefresh from "@/components/AutoRefresh";

export default async function TrackPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  const tid = id?.trim().toUpperCase();
  const s = tid ? await db.shipment.findUnique({ where: { trackingId: tid } }) : null;
  const live = s ? LIVE.includes(s.status) : false;

  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-4xl font-bold">Track a shipment</h1>
      <form action="/track" className="mt-6 flex flex-col gap-2 sm:flex-row">
        <input name="id" required defaultValue={tid} aria-label="Tracking ID" placeholder="Tracking ID, e.g. ETH-1A2B3C4D" className="field" />
        <button className="btn shrink-0">Track parcel</button>
      </form>

      {tid && !s && (
        <p role="alert" className="mt-8 border border-line px-4 py-3">
          No shipment found for {tid}. Check the ID and try again.
        </p>
      )}

      {s && (
        <section className="mt-10">
          <p className="font-display text-4xl font-bold text-white">{s.trackingId}</p>
          <p className="mt-1 text-dim">
            {SERVICES[s.service as ServiceKey]?.label ?? s.service}, booked on{" "}
            {s.createdAt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
          </p>
          {live && (
            <div className="mt-8">
              <AutoRefresh ms={15000} />
              <LiveMap trackingId={s.trackingId} initial={liveData(s)} />
            </div>
          )}
          <div className="mt-8">
            {s.status === "PENDING_PAYMENT" ? (
              <p className="border border-line px-4 py-3">{LABEL.PENDING_PAYMENT}. Tracking starts once payment is received.</p>
            ) : (
              <Timeline status={s.status} />
            )}
          </div>
        </section>
      )}
    </div>
  );
}
