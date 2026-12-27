"use client";

import { useActionState } from "react";
import Link from "next/link";
import { requestReset, resetPassword } from "@/app/password-actions";

export default function PasswordForm({ token }: { token?: string }) {
  const [state, action, pending] = useActionState(token ? resetPassword : requestReset, undefined);
  return (
    <form action={action} className="mx-auto max-w-md space-y-4">
      <h1 className="text-4xl font-bold">{token ? "Choose a new password" : "Forgot your password?"}</h1>
      {token ? (
        <>
          <input type="hidden" name="token" value={token} />
          <label className="label">New password<input name="password" type="password" required minLength={8} autoComplete="new-password" className="field mt-1" /></label>
          <label className="label">Type it again<input name="confirm" type="password" required minLength={8} autoComplete="new-password" className="field mt-1" /></label>
        </>
      ) : (
        <label className="label">Email<input name="email" type="email" required autoComplete="email" className="field mt-1" /></label>
      )}
      {state?.error && <p role="alert" className="text-sm font-medium text-[#B8430C]">{state.error}</p>}
      {state?.message && <p role="status" className="text-sm font-medium">{state.message}</p>}
      <button disabled={pending} className="btn w-full">{pending ? "Please wait" : token ? "Save password" : "Send reset link"}</button>
      <Link href={token ? "/forgot-password" : "/login"} className="inline-block text-sm underline">{token ? "Ask for a new link" : "Back to log in"}</Link>
    </form>
  );
}
