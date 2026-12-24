
import { db } from "@/lib/db";
import { LABEL } from "@/lib/status";
import { SERVICES, type ServiceKey } from "@/lib/pricing";
import { LIVE, liveData } from "@/lib/live";
import Timeline from "@/components/Timeline";
import LiveMap from "@/components/LiveMap";
import AutoRefresh from "@/components/AutoRefresh";

export default async function TrackPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  const tid = id?.trim().toUpperCase();

  const s = tid
    ? await db.shipment.findUnique({ where: { trackingId: tid } })
    : null;

  const live = s ? LIVE.includes(s.status) : false;

  return (
    <div className="relative mx-auto max-w-6xl overflow-hidden">

      {/* Ambient cinematic background */}

      <div className="relative">

        {/* Page heading */}
        <div className="animate-fade">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF6B2C]/40 bg-[#FF6B2C]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FF854F]">
            Shipment tracking
          </span>

          <h1 className="mt-5 font-display text-5xl font-bold tracking-tight text-[#0A1B2E] sm:text-6xl">
            Every delivery has
            <span className="block text-[#FF6B2C]">
              a destination.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[#565C66] sm:text-base">
            Follow your shipment's journey with real-time tracking
            updates from collection to delivery.
          </p>
        </div>

        {/* Tracking search */}
        <form
          action="/track"
          className="mt-9 flex flex-col gap-3 rounded-md border border-[#0A1B2E]/10 bg-white/80 p-4 transition-all duration-500 sm:flex-row sm:items-center sm:p-5"
        >
          <div className="flex flex-1 items-center gap-3 px-2">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#0A1B2E] text-[#FF6B2C]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5" />
              </svg>
            </div>

            <div className="min-w-0 flex-1">
              <label
                htmlFor="tracking-id"
                className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#565C66]"
              >
                Your tracking number
              </label>

              <input
                id="tracking-id"
                name="id"
                required
                defaultValue={tid}
                aria-label="Tracking ID"
                placeholder="ETH-1A2B3C4D"
                className="w-full border-0 bg-transparent py-2 text-base font-semibold tracking-wide text-[#0A1B2E] outline-none placeholder:font-normal placeholder:text-[#9AA0A8] focus:ring-0"
              />
            </div>
          </div>

          <button className="group relative overflow-hidden rounded-full bg-[#0A1B2E] px-8 py-4 font-semibold text-[#F5F5F7] shadow-md transition-all duration-300 hover:bg-[#17314D] hover:shadow-xl">
            <span className="relative z-10 transition-colors duration-300 group-hover:text-[#FF6B2C]">
              Track shipment
            </span>
          </button>
        </form>

        {/* Shipment not found */}
        {tid && !s && (
          <div
            role="alert"
            className="mt-8 animate-rise rounded-md border border-red-200 bg-red-50 p-6 text-red-800"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-lg font-bold">
                !
              </span>

              <div>
                <h2 className="font-semibold">
                  We couldn't find that shipment.
                </h2>
                <p className="mt-2 text-sm leading-6">
                  No shipment was found for{" "}
                  <strong>{tid}</strong>. Please check your tracking
                  number and try again.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Shipment details */}
        {s && (
          <div className="mt-10 space-y-8">

            {/* Shipment identity card */}
            <section className="relative overflow-hidden rounded-md bg-[#0A1B2E] p-6 text-[#F5F5F7] animate-rise sm:p-9">


              <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-end">

                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C5D2E0]">
                    Shipment identified
                  </div>

                  <p className="mt-4 break-all font-display text-4xl font-bold tracking-wide text-[#FF6B2C] sm:text-5xl">
                    {s.trackingId}
                  </p>

                  <p className="mt-3 text-sm text-[#C5D2E0]">
                    {SERVICES[s.service as ServiceKey]?.label ?? s.service}
                    {" "}service
                  </p>
                </div>

                <div className="rounded-md border border-white/10 bg-white/5 px-5 py-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C5D2E0]">
                    Booked on
                  </p>

                  <p className="mt-2 text-lg font-semibold">
                    {s.createdAt.toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                </div>

              </div>

              <div className="relative mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF6B2C]/15 text-[#FF6B2C]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <path d="M3 7h11v11H3zM14 11h4l3 3v4h-7z" />
                    <circle cx="7.5" cy="18" r="1.5" />
                    <circle cx="17.5" cy="18" r="1.5" />
                  </svg>
                </span>

                <div>
                  <p className="text-xs text-[#C5D2E0]">
                    Current shipment status
                  </p>
                  <p className="mt-1 font-semibold">
                    {LABEL[s.status]}
                  </p>
                </div>

                {live && (
                  <span className="ml-auto flex items-center gap-2 rounded-full border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#FF6B2C]">
                    Live
                  </span>
                )}
              </div>

            </section>

            {/* Live location */}
            {live && (
              <section className="animate-rise">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF854F]">
                      Live delivery
                    </span>

                    <h2 className="mt-1 font-display text-3xl font-bold text-[#0A1B2E]">
                      Follow your parcel
                    </h2>
                  </div>

                  <span className="flex items-center gap-2 text-xs text-[#565C66]">
                    Location updates enabled
                  </span>
                </div>

                <div className="overflow-hidden rounded-md border border-[#0A1B2E]/10 bg-white p-2 sm:p-3">
                  <AutoRefresh ms={15000} />
                  <LiveMap
                    trackingId={s.trackingId}
                    initial={liveData(s)}
                  />
                </div>

                <p className="mt-3 text-xs leading-6 text-[#565C66]">
                  The map displays the latest available rider location.
                  Location updates depend on the rider's device and
                  connection.
                </p>
              </section>
            )}

            {/* Shipment timeline */}
            <section className="rounded-md border border-[#0A1B2E]/10 bg-white/75 p-5 animate-rise sm:p-8">

              <div className="mb-7">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF854F]">
                  Delivery progress
                </span>

                <h2 className="mt-2 font-display text-3xl font-bold text-[#0A1B2E]">
                  Your shipment journey
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#565C66]">
                  Follow each stage as your parcel makes its way
                  to its destination.
                </p>
              </div>

              {s.status === "PENDING_PAYMENT" ? (
                <div className="rounded-md border border-[#FF6B2C]/30 bg-[#FF6B2C]/10 p-5">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FF6B2C]/20 text-[#FF854F]">
                      !
                    </span>

                    <div>
                      <p className="font-semibold text-[#0A1B2E]">
                        {LABEL.PENDING_PAYMENT}
                      </p>

                      <p className="mt-2 text-sm leading-6 text-[#565C66]">
                        Tracking starts once payment is received.
                        Your shipment will then progress through
                        its delivery stages.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <Timeline status={s.status} />
              )}

            </section>

            {/* Footer reassurance */}
            <div className="flex flex-col items-center gap-2 py-5 text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0A1B2E]/10 text-[#0A1B2E]">
                ✓
              </span>

              <p className="font-semibold text-[#0A1B2E]">
                Your delivery matters to us.
              </p>

              <p className="max-w-md text-xs leading-6 text-[#565C66]">
                Keep your tracking number safe. You can use it
                anytime to check your shipment's progress.
              </p>
            </div>

          </div>
        )}

      </div>
    </div>
  );
      }
              
