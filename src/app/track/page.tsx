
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
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#E9AD35]/10 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute -left-32 bottom-20 h-96 w-96 rounded-full bg-[#173B38]/10 blur-3xl animate-float" />

      <div className="relative">

        {/* Page heading */}
        <div className="animate-fade">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E9AD35]/40 bg-[#E9AD35]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#98701F]">
            <span className="h-2 w-2 rounded-full bg-[#E9AD35] animate-pulse" />
            Shipment tracking
          </span>

          <h1 className="mt-5 font-display text-5xl font-bold tracking-tight text-[#173B38] sm:text-6xl">
            Every delivery has
            <span className="block text-[#B98520]">
              a destination.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[#65736A] sm:text-base">
            Follow your shipment's journey with real-time tracking
            updates from collection to delivery.
          </p>
        </div>

        {/* Tracking search */}
        <form
          action="/track"
          className="mt-9 flex flex-col gap-3 rounded-3xl border border-[#173B38]/10 bg-white/80 p-4 shadow-[0_15px_45px_rgba(23,59,56,0.07)] backdrop-blur-xl transition-all duration-500 hover:shadow-[0_20px_55px_rgba(23,59,56,0.12)] sm:flex-row sm:items-center sm:p-5"
        >
          <div className="flex flex-1 items-center gap-3 px-2">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#173B38] text-[#E9AD35]">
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
                className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#65736A]"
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
                className="w-full border-0 bg-transparent py-2 text-base font-semibold tracking-wide text-[#173B38] outline-none placeholder:font-normal placeholder:text-[#A5AAA0] focus:ring-0"
              />
            </div>
          </div>

          <button className="group relative overflow-hidden rounded-full bg-[#173B38] px-8 py-4 font-semibold text-[#F5F3EA] shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#24534D] hover:shadow-xl">
            <span className="relative z-10 transition-colors duration-300 group-hover:text-[#E9AD35]">
              Track shipment →
            </span>
          </button>
        </form>

        {/* Shipment not found */}
        {tid && !s && (
          <div
            role="alert"
            className="mt-8 animate-rise rounded-3xl border border-red-200 bg-red-50 p-6 text-red-800"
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
            <section className="relative overflow-hidden rounded-3xl bg-[#173B38] p-6 text-[#F5F3EA] shadow-[0_20px_55px_rgba(23,59,56,0.16)] animate-rise sm:p-9">

              <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -right-8 -top-12 h-48 w-48 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-[#E9AD35]/10 blur-3xl" />

              <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-end">

                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D6CDAF]">
                    <span className="h-2 w-2 rounded-full bg-[#E9AD35] animate-pulse" />
                    Shipment identified
                  </div>

                  <p className="mt-4 break-all font-display text-4xl font-bold tracking-wide text-[#E9AD35] sm:text-5xl">
                    {s.trackingId}
                  </p>

                  <p className="mt-3 text-sm text-[#D6CDAF]">
                    {SERVICES[s.service as ServiceKey]?.label ?? s.service}
                    {" "}service
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D6CDAF]">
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
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E9AD35]/15 text-[#E9AD35]">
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
                  <p className="text-xs text-[#D6CDAF]">
                    Current shipment status
                  </p>
                  <p className="mt-1 font-semibold">
                    {LABEL[s.status]}
                  </p>
                </div>

                {live && (
                  <span className="ml-auto flex items-center gap-2 rounded-full border border-[#E9AD35]/30 bg-[#E9AD35]/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#E9AD35]">
                    <span className="h-2 w-2 rounded-full bg-[#E9AD35] animate-pulse" />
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
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#98701F]">
                      Live delivery
                    </span>

                    <h2 className="mt-1 font-display text-3xl font-bold text-[#173B38]">
                      Follow your parcel
                    </h2>
                  </div>

                  <span className="flex items-center gap-2 text-xs text-[#65736A]">
                    <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                    Location updates enabled
                  </span>
                </div>

                <div className="overflow-hidden rounded-3xl border border-[#173B38]/10 bg-white p-2 shadow-[0_15px_45px_rgba(23,59,56,0.08)] sm:p-3">
                  <AutoRefresh ms={15000} />
                  <LiveMap
                    trackingId={s.trackingId}
                    initial={liveData(s)}
                  />
                </div>

                <p className="mt-3 text-xs leading-6 text-[#65736A]">
                  The map displays the latest available rider location.
                  Location updates depend on the rider's device and
                  connection.
                </p>
              </section>
            )}

            {/* Shipment timeline */}
            <section className="rounded-3xl border border-[#173B38]/10 bg-white/75 p-5 shadow-[0_12px_40px_rgba(23,59,56,0.05)] backdrop-blur-sm animate-rise sm:p-8">

              <div className="mb-7">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#98701F]">
                  Delivery progress
                </span>

                <h2 className="mt-2 font-display text-3xl font-bold text-[#173B38]">
                  Your shipment journey
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#65736A]">
                  Follow each stage as your parcel makes its way
                  to its destination.
                </p>
              </div>

              {s.status === "PENDING_PAYMENT" ? (
                <div className="rounded-2xl border border-[#E9AD35]/30 bg-[#E9AD35]/10 p-5">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E9AD35]/20 text-[#98701F]">
                      !
                    </span>

                    <div>
                      <p className="font-semibold text-[#173B38]">
                        {LABEL.PENDING_PAYMENT}
                      </p>

                      <p className="mt-2 text-sm leading-6 text-[#65736A]">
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
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#173B38]/10 text-[#173B38]">
                ✓
              </span>

              <p className="font-semibold text-[#173B38]">
                Your delivery matters to us.
              </p>

              <p className="max-w-md text-xs leading-6 text-[#65736A]">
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
              
