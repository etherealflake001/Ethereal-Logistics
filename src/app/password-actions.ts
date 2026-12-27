"use server";

import { compare, hash } from "bcryptjs";
import { SignJWT, decodeJwt, jwtVerify } from "jose";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { sendEmail } from "@/lib/email";

export type ResetState = { message?: string; error?: string } | undefined;

const key = (passwordHash: string | null) => new TextEncoder().encode(`reset:${process.env.SESSION_SECRET}:${passwordHash ?? ""}`);

// Never built from the request, so nobody can point the link at another site.
function siteUrl() {
  const url = process.env.APP_URL?.trim();
  if (url && !url.includes("localhost")) return (url.startsWith("http") ? url : `https://${url}`).replace(/\/$/, "");
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return host ? `https://${host}` : "http://localhost:3000";
}

export async function requestReset(_: ResetState, fd: FormData): Promise<ResetState> {
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const user = email ? await db.user.findUnique({ where: { email } }) : null;
  if (user) {
    const token = await new SignJWT({}).setProtectedHeader({ alg: "HS256" }).setSubject(user.id).setExpirationTime("30m").sign(key(user.passwordHash));
    const link = `${siteUrl()}/reset-password?token=${token}`;
    await sendEmail({ to: user.email, subject: "Reset your Ethereal Logistics password", html: `<p>Use this link within 30 minutes to choose a new password.</p><p><a href="${link}">Reset password</a></p><p>If you did not ask for this, ignore this email.</p>` });
  }
  return { message: "If that email has an account, we have sent a reset link. Check your inbox and spam folder." };
}

export async function resetPassword(_: ResetState, fd: FormData): Promise<ResetState> {
  const password = String(fd.get("password") ?? "");
  if (password.length < 8) return { error: "Use at least 8 characters." };
  if (password !== String(fd.get("confirm") ?? "")) return { error: "The two passwords do not match." };
  const token = String(fd.get("token") ?? "");
  try {
    const user = await db.user.findUnique({ where: { id: String(decodeJwt(token).sub) } });
    if (!user) throw new Error("No user");
    await jwtVerify(token, key(user.passwordHash));
    if (user.passwordHash && (await compare(password, user.passwordHash))) return { error: "Choose a password you have not been using." };
    await db.user.update({ where: { id: user.id }, data: { passwordHash: await hash(password, 10) } });
  } catch {
    return { error: "This link has expired or was already used. Ask for a new one." };
  }
  redirect("/login?reset=1");
}
