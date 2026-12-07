"use client";

import { useActionState } from "react";
import { createRider } from "@/app/actions";

export default function AddRiderForm() {
  const [state, action, pending] = useActionState(createRider, undefined);
  return (
    <form action={action} className="border border-line bg-panel p-5">
      <h2 className="text-2xl font-semibold">Add a rider</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <input name="name" required placeholder="Full name" aria-label="Rider name" className="field" />
        <input name="email" type="email" required placeholder="Email" aria-label="Rider email" className="field" />
        <input name="password" required minLength={8} placeholder="Starting password" aria-label="Starting password" className="field" />
      </div>
      {state?.error && <p role="alert" className="mt-3 border border-brand px-3 py-2 text-sm text-white">{state.error}</p>}
      {state?.ok && <p className="mt-3 text-sm text-white">{state.ok}</p>}
      <button disabled={pending} className="btn mt-4">{pending ? "Adding" : "Add rider"}</button>
    </form>
  );
}
