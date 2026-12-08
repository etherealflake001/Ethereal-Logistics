import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { googleProfile, OAUTH_COOKIE, safeNext } from "@/lib/google";
import { createSession, homeFor } from "@/lib/session";

// Step 2: Google sends the visitor back here with a one-time code.
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const jar = await cookies();

  let saved: { state?: string; next?: string } | null = null;
  try {
    const raw = jar.get(OAUTH_COOKIE)?.value;
    saved = raw ? JSON.parse(Buffer.from(raw, "base64url").toString()) : null;
  } catch {
    saved = null;
  }
  jar.delete(OAUTH_COOKIE); // the state is single use

  if (params.get("error")) return redirect("/login?error=google-cancelled");

  const code = params.get("code");
  if (!saved?.state || !code || params.get("state") !== saved.state) {
    return redirect("/login?error=google-failed");
  }

  let google: Awaited<ReturnType<typeof googleProfile>> | null = null;
  try {
    google = await googleProfile(req, code);
  } catch {
    google = null;
  }
  if (!google) return redirect("/login?error=google-failed");
  if (!google.email || !google.verified) return redirect("/login?error=google-unverified");

  // Find the account: by Google ID first, then by email so an existing account gets linked.
  let user =
    (await db.user.findUnique({ where: { googleId: google.sub } })) ??
    (await db.user.findUnique({ where: { email: google.email } }));

  if (user) {
    if (user.googleId && user.googleId !== google.sub) return redirect("/login?error=google-failed");
    if (!user.googleId) {
      user = await db.user.update({ where: { id: user.id }, data: { googleId: google.sub } });
    }
  } else {
    // New Google sign-ups are always customers. Staff still need the staff code on /register.
    user = await db.user.create({
      data: {
        name: google.name || google.email.split("@")[0],
        email: google.email,
        googleId: google.sub,
        role: "CUSTOMER",
      },
    });
  }

  await createSession(user.id);
  return redirect(safeNext(saved.next) || homeFor(user.role));
}
