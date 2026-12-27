import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "./db";

const NAME = "eth_s2";
const key = () => new TextEncoder().encode(process.env.SESSION_SECRET);

export async function createSession(userId: string) {
  const user = await db.user.findUnique({ where: { id: userId }, select: { role: true } });
  const token = await new SignJWT({ userId })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime(user?.role === "RIDER" ? "12h" : "10m")
    .sign(key());
  (await cookies()).set(NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });
}

export async function destroySession() {
  (await cookies()).delete(NAME);
}

export async function getUser() {
  const token = (await cookies()).get(NAME)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key());
    return await db.user.findUnique({ where: { id: String(payload.userId) } });
  } catch {
    return null;
  }
}

export const homeFor = (role: string) => (role === "STAFF" ? "/staff" : role === "RIDER" ? "/rider" : "/dashboard");

export async function requireUser(role?: "STAFF" | "CUSTOMER" | "RIDER") {
  const user = await getUser();
  if (!user) redirect("/login");
  if (role && user.role !== role) redirect(homeFor(user.role));
  return user;
}
