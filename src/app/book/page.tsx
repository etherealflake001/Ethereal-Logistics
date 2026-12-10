"use client";

import { useActionState, useEffect, useState } from "react";
import {
  bookShipment,
  requestInternationalQuote,
} from "@/app/actions";
import { SERVICES, naira } from "@/lib/pricing";

const COUNTRY_CODES = `
AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ
BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ
CA CC CD CF CG CR CU CV CW CX CY CZ
DE DJ DK DM DO DZ
EC EE EG EH ER ES ET
FI FJ FK FM FO FR
GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY
HK HM HN HR HT HU
ID IE IL IM IN IO IQ IR IS IT
JE JM JO JP
KE KG KH KI KM KN KP KR KW KY KZ
LA LB LC LI LK LR LS LT LU LV LY
MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ
NA NC NE NF NG NI NL NO NP NR NU NZ
OM
PA PE PF PG PH PK PL PM PN PR PS PT PW PY
QA
RE RO RS RU RW
SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ
TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ
UA UG UM US UY UZ
VA VC VE VG VI VN VU
WF WS
YE YT
ZA ZM ZW
`.trim().split(/\s+/);

const countryNames = new Intl.DisplayNames(["en"], {
  type: "region",
});

const COUNTRIES = COUNTRY_CODES
  .map((code) => ({
    code,
    name: countryNames.of(code) || code,
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

const fieldClass =
  "field !rounded-xl !border-[#173B38]/15 !bg-[#F5F3EA]/70 !py-4 !text-[#263746] transition-all duration-300 focus:!border-[#E9AD35] focus:!bg-white";

const cardClass =
  "rounded-3xl border border-[#173B38]/10 bg-white/75 p-5 shadow-[0_12px_40px_rgba(23,59,56,0.05)] backdrop-blur-sm transition-all duration-300 hover:shadow-[0_18px_45px_rgba(23,59,56,0.09)] sm:p-7";

function Field({
  label,
  name,
  placeholder,
  required = false,
  type = "text",
  min,
  step,
  defaultValue,
}: {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  type?: string;
  min?: string;
  step?: string;
  defaultValue?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="label">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        min={min}
        step={step}
        defaultValue={defaultValue}
        className={fieldClass}
      />
    </div>
  );
}

function CountryField({
  label,
  name,
  required = true,
  defaultValue = "",
}: {
  label: string;
  name: string;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="label">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>
      <select
        id={name}
        name={name}
        required={required}
        defaultValue={defaultValue}
        className={fieldClass}
      >
        <option value="" disabled>
          Select a country
        </option>
        {COUNTRIES.map((country) => (
          <option key={country.code} value={country.name}>
            {country.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function BookPage() {
  const [tab, setTab] = useState<"domestic" | "international">(
    "domestic"
  );

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (params.get("type") === "international") {
      setTab("international");
    }
  }, []);

  const [domesticState, domesticAction, domesticPending] =
    useActionState(bookShipment, undefined);

  const [internationalState, internationalAction, internationalPending] =
    useActionState(requestInternationalQuote, undefined);

  const v = domesticState?.values;
  const iv = internationalState?.values;

  return (
    <div className="relative mx-auto max-w-6xl overflow-hidden">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#E9AD35]/10 blur-3xl animate-float-slow" />
      <div className="pointer-events-none absolute -bottom-20 -left-24 h-72 w-72 rounded-full bg-[#173B38]/10 blur-3xl animate-float" />

      <div className="relative">
        <header className="mb-8 animate-fade">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E9AD35]/40 bg-[#E9AD35]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#98701F]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#E9AD35]" />
            Ethereal shipping
          </span>

          <h1 className="mt-5 font-display text-5xl font-bold tracking-tight text-[#173B38] sm:text-6xl">
            Wherever it goes,
            <span className="block text-[#B98520]">
              we'll get it there.
            </span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#65736A] sm:text-base">
            Ship across Nigeria or around the world. Choose your
            shipping destination and let's get your journey started.
          </p>
        </header>

        {/* SHIPPING TYPE SELECTOR */}
        <div className="mb-8 grid grid-cols-2 gap-3 rounded-3xl border border-[#173B38]/10 bg-white/70 p-2 shadow-sm">
          <button
            type="button"
            onClick={() => setTab("domestic")}
            className={`rounded-2xl px-4 py-5 text-left transition-all duration-300 ${
              tab === "domestic"
                ? "bg-[#173B38] text-[#F5F3EA] shadow-lg"
                : "text-[#173B38] hover:bg-[#F5F3EA]"
            }`}
          >
            <span className="text-2xl">🇳🇬</span>
            <span className="mt-2 block font-semibold">
              Domestic shipping
            </span>
            <span className={`mt-1 block text-xs ${
              tab === "domestic" ? "text-white/65" : "text-[#65736A]"
            }`}>
              Within Nigeria
            </span>
          </button>

          <button
            type="button"
            onClick={() => setTab("international")}
            className={`rounded-2xl px-4 py-5 text-left transition-all duration-300 ${
              tab === "international"
                ? "bg-[#173B38] text-[#F5F3EA] shadow-lg"
                : "text-[#173B38] hover:bg-[#F5F3EA]"
            }`}
          >
            <span className="text-2xl">🌍</span>
            <span className="mt-2 block font-semibold">
              International shipping
            </span>
            <span className={`mt-1 block text-xs ${
              tab === "international" ? "text-white/65" : "text-[#65736A]"
            }`}>
              Worldwide destinations
            </span>
          </button>
        </div>

        {tab === "domestic" ? (
          /* DOMESTIC BOOKING */
          <div className="grid gap-10 animate-fade lg:grid-cols-[1fr_350px]">
            <section>
              <div className={cardClass}>
                <div className="mb-6">
                  <h2 className="font-display text-2xl font-bold text-[#173B38]">
                    Delivery route
                  </h2>
                  <p className="mt-1 text-xs text-[#65736A]">
                    Where should we collect and deliver?
                  </p>
                </div>

                <form action={domesticAction} className="space-y-7">
                  <div className="space-y-5">
                    <Field
                      label="Pickup address"
                      name="pickup"
                      defaultValue={v?.pickup}
                      placeholder="Street, area, city"
                      required
                    />

                    <div className="ml-3 h-7 border-l-2 border-dashed border-[#E9AD35]" />

                    <Field
                      label="Drop-off address"
                      name="dropoff"
                      defaultValue={v?.dropoff}
                      placeholder="Street, area, city"
                      required
                    />
                  </div>

                  <div className="border-t border-[#173B38]/10 pt-6">
                    <h3 className="mb-5 font-display text-xl font-bold text-[#173B38]">
                      Shipment details
                    </h3>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field
                        label="Package weight (kg)"
                        name="weight"
                      defaultValue={v?.weight}
                        type="number"
                        min="0.1"
                        step="0.1"
                        placeholder="e.g. 2.5"
                        required
                      />

                      <div>
                        <label htmlFor="service" className="label">
                          Delivery service
                        </label>
                        <select
                          id="service"
                          name="service"
                          defaultValue={v?.service ?? "standard"}
                          className={fieldClass}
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

                  {domesticState?.quote && (
                    <div role="status" className="rounded-2xl border border-[#E9AD35]/50 bg-[#E9AD35]/10 px-5 py-4 text-[#173B38] lg:hidden">
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#98701F]">
                        Your delivery price
                      </span>
                      <p className="mt-1 font-display text-3xl font-bold">
                        {naira(domesticState.quote.price)}
                      </p>
                      <p className="text-xs text-[#65736A]">
                        About {domesticState.quote.km} km by road
                      </p>
                    </div>
                  )}

                  {domesticState?.error && (
                    <div role="alert" className="rounded-2xl border border-red-300 bg-red-50 px-5 py-4 text-sm text-red-800">
                      {domesticState.error}
                    </div>
                  )}

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      name="intent"
                      value="quote"
                      disabled={domesticPending}
                      className="flex-1 rounded-full border border-[#173B38]/20 bg-white px-7 py-4 font-semibold text-[#173B38] transition-all hover:-translate-y-1 hover:border-[#E9AD35] hover:bg-[#F5F3EA] disabled:opacity-50"
                    >
                      {domesticPending ? "Please wait..." : "Calculate my price"}
                    </button>

                    <button
                      name="intent"
                      value="book"
                      disabled={domesticPending}
                      className="flex-1 rounded-full bg-[#173B38] px-7 py-4 font-semibold text-[#F5F3EA] shadow-lg transition-all hover:-translate-y-1 hover:bg-[#24534D] disabled:opacity-50"
                    >
                      {domesticPending ? "Processing..." : "Book and pay →"}
                    </button>
                  </div>

                  <p className="text-center text-xs leading-6 text-[#65736A]">
                    Your domestic booking and payment process remains
                    unchanged.
                  </p>
                </form>
              </div>
            </section>

            <aside className="h-fit lg:sticky lg:top-28">
              <div className="rounded-3xl bg-[#173B38] p-7 text-[#F5F3EA] shadow-[0_20px_55px_rgba(23,59,56,0.18)]">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6CDAF]">
                  Price summary
                </span>

                <h2 className="mt-8 font-display text-3xl font-bold">
                  Your delivery price
                </h2>

                {domesticState?.quote ? (
                  <>
                    <p className="mt-5 font-display text-5xl font-bold text-[#E9AD35]">
                      {naira(domesticState.quote.price)}
                    </p>
                    <div className="my-7 h-px bg-white/15" />
                    <div className="flex justify-between gap-4 text-sm">
                      <span className="text-[#D6CDAF]">
                        Estimated road distance
                      </span>
                      <span className="font-semibold">
                        {domesticState.quote.km} km
                      </span>
                    </div>
                    <p className="mt-6 text-xs leading-6 text-[#D6CDAF]">
                      Continue with Book and pay to complete your
                      shipment booking.
                    </p>
                  </>
                ) : (
                  <div className="mt-6">
                    <p className="font-display text-5xl font-bold text-white/20">
                      ₦ -- --
                    </p>
                    <div className="my-5 h-px bg-white/15" />
                    <p className="text-sm leading-7 text-[#D6CDAF]">
                      Your estimated delivery price will appear here
                      after you calculate your route.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-5 rounded-2xl border border-[#173B38]/10 bg-white/60 p-5">
                <h3 className="font-semibold text-[#173B38]">
                  Your delivery, handled with care.
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#65736A]">
                  Every domestic shipment receives a tracking ID so
                  you can follow its journey.
                </p>
              </div>
            </aside>
          </div>
        ) : (
                /* INTERNATIONAL BOOKING */
          <div className="grid gap-10 animate-fade lg:grid-cols-[1fr_350px]">
            <section>
              <form
                action={internationalAction}
                className="space-y-7"
              >
                <div className={cardClass}>
                  <div className="mb-6">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B98520]">
                      Step 01
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-bold text-[#173B38]">
                      Where is it coming from?
                    </h2>
                    <p className="mt-1 text-xs text-[#65736A]">
                      Enter the complete collection address.
                    </p>
                  </div>

                  <div className="space-y-5">
                    <CountryField
                      label="Origin country"
                      name="originCountry"
                      defaultValue={iv?.originCountry}
                    />

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field
                        label="State / Province / Region"
                        name="originRegion"
                        defaultValue={iv?.originRegion}
                        placeholder="Optional"
                      />
                      <Field
                        label="City"
                        name="originCity"
                        defaultValue={iv?.originCity}
                        placeholder="e.g. Lagos"
                        required
                      />
                    </div>

                    <Field
                      label="Street address"
                      name="originAddress"
                        defaultValue={iv?.originAddress}
                      placeholder="House number, street, area"
                      required
                    />

                    <Field
                      label="Postal / ZIP code"
                      name="originPostalCode"
                        defaultValue={iv?.originPostalCode}
                      placeholder="Optional"
                    />
                  </div>
                </div>

                <div className="flex justify-center">
                  <div className="flex items-center gap-3 rounded-full border border-[#E9AD35]/40 bg-[#E9AD35]/10 px-5 py-3 text-sm font-semibold text-[#98701F]">
                    <span>✈️</span>
                    International journey
                    <span>🌍</span>
                  </div>
                </div>

                <div className={cardClass}>
                  <div className="mb-6">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B98520]">
                      Step 02
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-bold text-[#173B38]">
                      Where is it going?
                    </h2>
                    <p className="mt-1 text-xs text-[#65736A]">
                      Enter the delivery destination.
                    </p>
                  </div>

                  <div className="space-y-5">
                    <CountryField
                      label="Destination country"
                      name="destinationCountry"
                      defaultValue={iv?.destinationCountry}
                    />

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field
                        label="State / Province / Region"
                        name="destinationRegion"
                        defaultValue={iv?.destinationRegion}
                        placeholder="Optional"
                      />
                      <Field
                        label="City"
                        name="destinationCity"
                        defaultValue={iv?.destinationCity}
                        placeholder="e.g. London"
                        required
                      />
                    </div>

                    <Field
                      label="Street address"
                      name="destinationAddress"
                        defaultValue={iv?.destinationAddress}
                      placeholder="House number, street, area"
                      required
                    />

                    <Field
                      label="Postal / ZIP code"
                      name="destinationPostalCode"
                        defaultValue={iv?.destinationPostalCode}
                      placeholder="Optional"
                    />
                  </div>
                </div>

                <div className={cardClass}>
                  <div className="mb-6">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B98520]">
                      Step 03
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-bold text-[#173B38]">
                      Tell us about your shipment
                    </h2>
                    <p className="mt-1 text-xs text-[#65736A]">
                      Help us understand what we're transporting.
                    </p>
                  </div>

                  <div className="space-y-5">
                    <div>
                      <label htmlFor="transportMode" className="label">
                        Preferred freight method
                      </label>
                      <select
                        id="transportMode"
                        name="transportMode"
                        required
                        defaultValue={iv?.transportMode ?? ""}
                        className={fieldClass}
                      >
                        <option value="" disabled>
                          Choose a shipping method
                        </option>
                        <option value="AIR">
                          ✈️ Air freight
                        </option>
                        <option value="OCEAN">
                          🚢 Ocean freight
                        </option>
                      </select>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field
                        label="Weight (kg)"
                        name="weight"
                        defaultValue={iv?.weight}
                        type="number"
                        min="0.1"
                        step="0.1"
                        placeholder="e.g. 12.5"
                        required
                      />
                      <Field
                        label="Length (cm)"
                        name="length"
                        defaultValue={iv?.length}
                        type="number"
                        min="0.1"
                        step="0.1"
                        placeholder="Optional"
                      />
                      <Field
                        label="Width (cm)"
                        name="width"
                        defaultValue={iv?.width}
                        type="number"
                        min="0.1"
                        step="0.1"
                        placeholder="Optional"
                      />
                      <Field
                        label="Height (cm)"
                        name="height"
                        defaultValue={iv?.height}
                        type="number"
                        min="0.1"
                        step="0.1"
                        placeholder="Optional"
                      />
                    </div>

                    <div>
                      <label htmlFor="cargoDescription" className="label">
                        What are you shipping?
                      </label>
                      <textarea
                        id="cargoDescription"
                        name="cargoDescription"
                        defaultValue={iv?.cargoDescription}
                        required
                        rows={4}
                        placeholder="Describe the items, quantity and packaging..."
                        className={fieldClass}
                      />
                    </div>

                    <div>
                      <label htmlFor="customerNote" className="label">
                        Additional instructions
                      </label>
                      <textarea
                        id="customerNote"
                        name="customerNote"
                        defaultValue={iv?.customerNote}
                        rows={3}
                        placeholder="Anything else our shipping team should know? (Optional)"
                        className={fieldClass}
                      />
                    </div>
                  </div>
                </div>

                {internationalState?.error && (
                  <div
                    role="alert"
                    className="rounded-2xl border border-red-300 bg-red-50 px-5 py-4 text-sm text-red-800"
                  >
                    {internationalState.error}
                  </div>
                )}

                {internationalState?.ok && (
                  <div
                    role="status"
                    className="rounded-2xl border border-green-300 bg-green-50 px-5 py-4 text-sm leading-7 text-green-900"
                  >
                    <strong>Request received!</strong>
                    <br />
                    {internationalState.ok}
                    <br />
                    Our team will review your shipment details and
                    prepare a quote.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={internationalPending}
                  className="w-full rounded-full bg-[#173B38] px-7 py-5 font-semibold text-[#F5F3EA] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#24534D] hover:shadow-xl disabled:opacity-50"
                >
                  {internationalPending
                    ? "Submitting your request..."
                    : "Request international shipping quote →"}
                </button>

                <p className="text-center text-xs leading-6 text-[#65736A]">
                  International shipping prices are confirmed by our
                  team. Submitting this form does not charge you or
                  create a paid shipment.
                </p>
              </form>
            </section>

            <aside className="h-fit lg:sticky lg:top-28">
              <div className="relative overflow-hidden rounded-3xl bg-[#173B38] p-7 text-[#F5F3EA] shadow-[0_20px_55px_rgba(23,59,56,0.18)]">
                <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10" />
                <div className="pointer-events-none absolute -bottom-16 -left-12 h-48 w-48 rounded-full bg-[#E9AD35]/10 blur-2xl" />

                <div className="relative">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6CDAF]">
                    Worldwide delivery
                  </span>

                  <div className="my-8 flex items-center justify-center gap-5 text-5xl">
                    <span className="animate-float">📦</span>
                    <span className="text-3xl text-[#E9AD35]">✈️</span>
                    <span className="animate-float">🌍</span>
                  </div>

                  <h2 className="font-display text-3xl font-bold">
                    Your shipment,
                    <span className="block text-[#E9AD35]">
                      beyond borders.
                    </span>
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-[#D6CDAF]">
                    From local collection to international
                    destinations, we'll help coordinate your shipment.
                  </p>

                  <div className="my-7 h-px bg-white/15" />

                  <div className="space-y-5">
                    <div className="flex items-start gap-3">
                      <span className="text-xl">✈️</span>
                      <div>
                        <p className="font-semibold text-[#E9AD35]">
                          Air freight
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#D6CDAF]">
                          For shipments where speed is important.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="text-xl">🚢</span>
                      <div>
                        <p className="font-semibold text-[#E9AD35]">
                          Ocean freight
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#D6CDAF]">
                          For larger shipments and cargo.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="text-xl">🌍</span>
                      <div>
                        <p className="font-semibold text-[#E9AD35]">
                          Cross-border shipping
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#D6CDAF]">
                          Ship between different countries.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-[#173B38]/10 bg-white/60 p-5">
                <h3 className="font-semibold text-[#173B38]">
                  What happens next?
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#65736A]">
                  Submit your details. Our team reviews the route,
                  cargo and freight method, then provides a quote
                  for your approval.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
