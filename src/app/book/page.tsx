"use client";

import { useActionState } from "react";
import { bookShipment } from "@/app/actions";
import { SERVICES, naira } from "@/lib/pricing";

export default function BookPage() {
  const [state, action, pending] = useActionState(bookShipment, undefined);
  const v = state?.values;
  return (
    <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-[1fr_320px]">
      <form action={action} className="space-y-4">
        <h1 className="text-4xl font-bold">Get a price and book</h1>
        <div>
          <label htmlFor="pickup" className="label">Pickup address</label>
          <input id="pickup" name="pickup" required defaultValue={v?.pickup} placeholder="Street, area, city" className="field" />
        </div>
        <div>
          <label htmlFor="dropoff" className="label">Drop-off address</label>
          <input id="dropoff" name="dropoff" required defaultValue={v?.dropoff} placeholder="Street, area, city" className="field" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="weight" className="label">Weight (kg)</label>
            <input id="weight" name="weight" type="number" step="0.1" min="0.1" required defaultValue={v?.weight} className="field" />
          </div>
          <div>
            <label htmlFor="service" className="label">Service</label>
            <select id="service" name="service" defaultValue={v?.service ?? "standard"} className="field">
              {Object.entries(SERVICES).map(([k, s]) => (
                <option key={k} value={k}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>
        {state?.error && <p role="alert" className="border border-brand px-3 py-2 text-sm text-white">{state.error}</p>}
        <div className="flex flex-wrap gap-3">
          <button name="intent" value="quote" disabled={pending} className="btn-ghost">Get price</button>
          <button name="intent" value="book" disabled={pending} className="btn">Book and pay</button>
        </div>
      </form>
      <aside className="h-fit border border-line bg-panel p-6">
        <h2 className="text-xl font-semibold">Your price</h2>
        {state?.quote ? (
          <>
            <p className="mt-3 font-display text-5xl font-bold text-white">{naira(state.quote.price)}</p>
            <p className="mt-2 text-sm text-dim">Distance: about {state.quote.km} km by road (estimated).</p>
            <p className="mt-1 text-sm text-dim">You need an account to book.</p>
          </>
        ) : (
          <p className="mt-3 text-sm text-dim">
            Enter the details and select Get price. Nothing is booked until you select Book and pay.
          </p>
        )}
      </aside>
    </div>
  );
}
