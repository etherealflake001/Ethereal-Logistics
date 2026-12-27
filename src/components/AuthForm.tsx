
"use client";

import { useActionState } from "react";
import Link from "next/link";
import { login, register } from "@/app/actions";

const GOOGLE_ERRORS: Record<string, string> = {
  "google-failed": "Google sign-in did not finish. Please try again.",
  "google-cancelled": "Google sign-in was cancelled.",
  "google-unverified": "Your Google email is not verified, so it cannot be used to sign in.",
  "google-not-set-up": "Google sign-in is not set up yet. Use your email and password for now.",
};

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" />
      <path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
    </svg>
  );
}

const WHY: Record<string, string> = {
  invalid_client: "The Google client ID or secret is wrong.",
  redirect_uri_mismatch: "This site's address is missing from the Google redirect URIs.",
  invalid_grant: "The sign-in expired. Start again.",
  "no-cookie": "Your browser did not keep the sign-in cookie.",
  state: "The sign-in expired. Start again.",
};

export default function AuthForm({ mode, next, error, why, reset }: { mode: "login" | "register"; next?: string; error?: string; why?: string; reset?: string }) {
  const [state, action, pending] = useActionState(mode === "login" ? login : register, undefined);
  const v = state?.values;
  const isLogin = mode === "login";
  const message = state?.error ?? (error ? `${GOOGLE_ERRORS[error] ?? ""}${why ? ` ${WHY[why] ?? ""} (code: ${why})` : ""}` : undefined);
  const googleHref = `/api/auth/google${next ? `?next=${encodeURIComponent(next)}` : ""}`;

  return (
    <form action={action} className="mx-auto max-w-md space-y-4">
      <h1 className="text-4xl font-bold">
        {isLogin ? "Log in" : "Create your account"}
      </h1>

      <div>
        <a href={googleHref} className="btn-ghost w-full gap-3">
          <GoogleIcon />
          Continue with Google
        </a>
        {!isLogin && (
          <p className="mt-2 text-sm text-dim">
            Signing up with Google creates a customer account.
          </p>
        )}
      </div>

      <div className="flex items-center gap-3 text-sm text-dim" aria-hidden="true">
        <span className="h-px flex-1 bg-line" />
        or use your email
        <span className="h-px flex-1 bg-line" />
      </div>

      {next && <input type="hidden" name="next" value={next} />}

      {!isLogin && (
        <div>
          <label htmlFor="name" className="label">Full name</label>
          <input id="name" name="name" required defaultValue={v?.name} autoComplete="name" className="field" />
        </div>
      )}

      <div>
        <label htmlFor="email" className="label">Email</label>
        <input id="email" name="email" type="email" required defaultValue={v?.email} autoComplete="email" className="field" />
      </div>

      <div>
        <label htmlFor="password" className="label">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={isLogin ? undefined : 8}
          autoComplete={isLogin ? "current-password" : "new-password"}
          className="field"
        />
      </div>

      {isLogin && <Link href="/forgot-password" className="inline-block text-sm underline underline-offset-4">Forgot password?</Link>}
      {reset && <p role="status" className="text-sm font-medium">Your password has been changed. Log in with the new one.</p>}

      {!isLogin && (
        <div>
          <label htmlFor="code" className="label">
            Staff code <span className="text-dim">(staff only, leave empty if you are a customer)</span>
          </label>
          <input id="code" name="code" autoComplete="off" className="field" />
        </div>
      )}

      {message && (
        <p
          role="alert"
          className="rounded-lg border border-[#FF6B2C]/40 bg-[#FFF0E8] px-3 py-3 text-sm font-medium text-[#1D1D1F]"
        >
          {message}
        </p>
      )}

      <button disabled={pending} className="btn w-full">
        {pending ? "Please wait" : isLogin ? "Log in" : "Create account"}
      </button>

      <p className="text-sm text-dim">
        {isLogin ? "New here? " : "Already have an account? "}
        <Link href={isLogin ? "/register" : "/login"} className="text-silver underline underline-offset-4">
          {isLogin ? "Create an account" : "Log in"}
        </Link>
      </p>
    </form>
  );
}
