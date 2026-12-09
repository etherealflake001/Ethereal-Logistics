
"use client";

import { useActionState } from "react";
import { bookShipment } from "@/app/actions";
import { SERVICES, naira } from "@/lib/pricing";

export default function BookPage() {
  const [state, action, pending] = useActionState(
    bookShipment,
    undefined
  );

  const v = state?.values;

  return (
    <div className="relative mx-auto max-w-6xl overflow-hidden">

      {/* Ambient background decoration */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#E9AD35]/10 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute -bottom-20 -left-24 h-72 w-72 rounded-full bg-[#173B38]/10 blur-3xl animate-float" />

      <div className="relative grid gap-10 lg:grid-cols-[1fr_350px]">

        {/* Booking form */}
        <section className="animate-fade">

          <div className="mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E9AD35]/40 bg-[#E9AD35]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#98701F]">
              <span className="h-2 w-2 rounded-full bg-[#E9AD35] animate-pulse" />
              Shipment booking
            </span>

            <h1 className="mt-5 font-display text-5xl font-bold tracking-tight text-[#173B38] sm:text-6xl">
              Let's get your
              <span className="block text-[#B98520]">
                delivery moving.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#65736A] sm:text-base">
              Tell us where your shipment is going. We'll calculate
              your estimated delivery price before you book.
            </p>
          </div>

          <form action={action} className="space-y-7">

            {/* Addresses */}
            <div className="rounded-3xl border border-[#173B38]/10 bg-white/70 p-5 shadow-[0_12px_40px_rgba(23,59,56,0.04)] backdrop-blur-sm transition-all duration-500 hover:shadow-[0_18px_45px_rgba(23,59,56,0.09)] sm:p-7">

              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#173B38] text-[#E9AD35]">
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.7">
                    <circle cx="12" cy="12" r="8" />
                    <circle cx="12" cy="12" r="2.5" />
                  </svg>
                </div>

                <div>
                  <h2 className="font-display text-2xl font-bold text-[#173B38]">
                    Delivery route
                  </h2>
                  <p className="text-xs text-[#65736A]">
                    Where should we collect and deliver?
                  </p>
                </div>
              </div>

              <div className="space-y-5">

                <div className="relative">
                  <label htmlFor="pickup" className="label">
                    Pickup address
                  </label>

                  <div className="relative">
                    <span className="absolute left-4 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-[3px] border-[#173B38] bg-[#F5F3EA]" />
                    <input
                      id="pickup"
                      name="pickup"
                      required
                      defaultValue={v?.pickup}
                      placeholder="Street, area, city"
                      className="field !rounded-xl !border-[#173B38]/15 !bg-[#F5F3EA]/70 !py-4 !pl-11 !text-[#263746] transition-all duration-300 focus:!border-[#E9AD35] focus:!bg-white focus:!shadow-[0_0_0_4px_rgba(233,173,53,0.10)]"
                    />
                  </div>
                </div>

                <div className="ml-[21px] h-7 border-l-2 border-dashed border-[#E9AD35]" />

                <div>
                  <label htmlFor="dropoff" className="label">
                    Drop-off address
                  </label>

                  <div className="relative">
                    <span className="absolute left-4 top-1/2 h-3 w-3 -translate-y-1/2 rounded-sm bg-[#E9AD35] shadow-[0_0_12px_rgba(233,173,53,0.5)]" />
                    <input
                      id="dropoff"
                      name="dropoff"
                      required
                      defaultValue={v?.dropoff}
                      placeholder="Street, area, city"
                      className="field !rounded-xl !border-[#173B38]/15 !bg-[#F5F3EA]/70 !py-4 !pl-11 !text-[#263746] transition-all duration-300 focus:!border-[#E9AD35] focus:!bg-white focus:!shadow-[0_0_0_4px_rgba(233,173,53,0.10)]"
                    />
                  </div>
                </div>

              </div>
            </div>

            {/* Shipment details */}
            <div className="rounded-3xl border border-[#173B38]/10 bg-white/70 p-5 shadow-[0_12px_40px_rgba(23,59,56,0.04)] backdrop-blur-sm transition-all duration-500 hover:shadow-[0_18px_45px_rgba(23,59,56,0.09)] sm:p-7">

              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E9AD35]/20 text-[#98701F]">
                  <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.7">
                    <path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5v-9Z" />
                    <path d="m3 7.5 9 4.5 9-4.5M12 12v9M7.5 5.25l9 4.5" />
                  </svg>
                </div>

                <div>
                  <h2 className="font-display text-2xl font-bold text-[#173B38]">
                    Shipment details
                  </h2>
                  <p className="text-xs text-[#65736A]">
                    Tell us what we're delivering.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label htmlFor="weight" className="label">
                    Package weight (kg)
                  </label>

                  <input
                    id="weight"
                    name="weight"
                    type="number"
                    step="0.1"
                    min="0.1"
                    required
                    defaultValue={v?.weight}
                    placeholder="e.g. 2.5"
                    className="field !rounded-xl !border-[#173B38]/15 !bg-[#F5F3EA]/70 !py-4 !text-[#263746] transition-all duration-300 focus:!border-[#E9AD35] focus:!bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="label">
                    Delivery service
                  </label>

                  <select
                    id="service"
                    name="service"
                    defaultValue={v?.service ?? "standard"}
                    className="field !rounded-xl !border-[#173B38]/15 !bg-[#F5F3EA]/70 !py-4 !text-[#263746] transition-all duration-300 focus:!border-[#E9AD35] focus:!bg-white"
                  >
                    {Object.entries(SERVICES).map(([k, s]) => (
                      <option key={k} value={k}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

              </div>
            </div>

            {/* Error message */}
            {state?.error && (
              <div
                role="alert"
                className="animate-rise rounded-2xl border border-red-300 bg-red-50 px-5 py-4 text-sm text-red-800"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-red-100 font-bold">
                    !
                  </span>
                  {state.error}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col gap-3 sm:flex-row">

              <button
                name="intent"
                value="quote"
                disabled={pending}
                className="group flex-1 rounded-full border border-[#173B38]/20 bg-white px-7 py-4 font-semibold text-[#173B38] transition-all duration-300 hover:-translate-y-1 hover:border-[#E9AD35] hover:bg-[#F5F3EA] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
              >
                {pending ? "Please wait..." : "Calculate my price"}
              </button>

              <button
                name="intent"
                value="book"
                disabled={pending}
                className="group relative flex-1 overflow-hidden rounded-full bg-[#173B38] px-7 py-4 font-semibold text-[#F5F3EA] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#24534D] hover:shadow-[0_12px_30px_rgba(23,59,56,0.2)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span className="relative z-10 transition-colors duration-300 group-hover:text-[#E9AD35]">
                  {pending ? "Processing..." : "Book and pay →"}
                </span>
              </button>

            </div>

            <p className="text-center text-xs leading-6 text-[#65736A]">
              Your shipment is not booked until you complete the booking
              and payment process.
            </p>

          </form>
        </section>

        {/* Price summary */}
        <aside className="h-fit animate-rise lg:sticky lg:top-28">

          <div className="relative overflow-hidden rounded-3xl bg-[#173B38] p-7 text-[#F5F3EA] shadow-[0_20px_55px_rgba(23,59,56,0.18)]">

            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-[#E9AD35]/10 blur-2xl" />

            <div className="relative">

              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6CDAF]">
                  Price summary
                </span>

                <span className="rounded-full border border-[#E9AD35]/30 bg-[#E9AD35]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E9AD35]">
                  Estimate
                </span>
              </div>

              <h2 className="mt-8 font-display text-3xl font-bold">
                Your delivery price
              </h2>

              {state?.quote ? (
                <div className="animate-rise">

                  <p className="mt-5 font-display text-5xl font-bold tracking-tight text-[#E9AD35] sm:text-6xl">
                    {naira(state.quote.price)}
                  </p>

                  <div className="my-7 h-px bg-white/15" />

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm text-[#D6CDAF]">
                      Estimated road distance
                    </span>
                    <span className="font-semibold">
                      {state.quote.km} km
                    </span>
                  </div>

                  <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm font-semibold text-[#E9AD35]">
                      Ready to send?
                    </p>
                    <p className="mt-2 text-xs leading-6 text-[#D6CDAF]">
                      Continue with Book and pay to complete your
                      shipment booking.
                    </p>
                  </div>

                </div>
              ) : (
                <div className="mt-6">

                  <div className="flex h-20 items-center">
                    <span className="font-display text-5xl font-bold text-white/20">
                      ₦ -- --
                    </span>
                  </div>

                  <div className="my-5 h-px bg-white/15" />

                  <p className="text-sm leading-7 text-[#D6CDAF]">
                    Your estimated delivery price will appear here
                    once you enter your shipment details and calculate
                    your price.
                  </p>

                  <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E9AD35]/15 text-[#E9AD35]">
                      ✓
                    </span>
                    <p className="text-xs leading-5 text-[#D6CDAF]">
                      No booking is created when you only request a quote.
                    </p>
                  </div>

                </div>
              )}

            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-[#173B38]/10 bg-white/60 p-5">
            <h3 className="font-semibold text-[#173B38]">
              Your delivery, handled with care.
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#65736A]">
              Every shipment receives a tracking ID so you can follow
              its journey from pickup to delivery.
            </p>
          </div>

        </aside>

      </div>
    </div>
  );
                  }
