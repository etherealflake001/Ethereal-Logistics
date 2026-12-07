"use client";

import { useActionState } from "react";
import Link from "next/link";
import { login, register } from "@/app/actions";

export default function AuthForm({ mode, next }: { mode: "login" | "register"; next?: string }) {
  const [state, action, pending] = useActionState(mode === "login" ? login : register, undefined);
  const v = state?.values;
  const isLogin = mode === "login";
  return (
    <form action={action} className="mx-auto max-w-md space-y-4">
      <h1 className="text-4xl font-bold">{isLogin ? "Log in" : "Create your account"}</h1>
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
        <input id="password" name="password" type="password" required minLength={isLogin ? undefined : 8}
          autoComplete={isLogin ? "current-password" : "new-password"} className="field" />
      </div>
      {!isLogin && (
        <div>
          <label htmlFor="code" className="label">Staff code <span className="text-dim">(staff only, leave empty if you are a customer)</span></label>
          <input id="code" name="code" autoComplete="off" className="field" />
        </div>
      )}
      {state?.error && <p role="alert" className="border border-brand px-3 py-2 text-sm text-white">{state.error}</p>}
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
