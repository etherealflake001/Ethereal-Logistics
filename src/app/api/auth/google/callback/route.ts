import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { sendEmail, welcomeEmail } from "@/lib/email";
import { googleProfile, OAUTH_COOKIE, safeNext } from "@/lib/google";
import { createSession, homeFor } from "@/lib/session";

// Step 2: Google sends the visitor back here with a code.
export async function GET(req: Request) {
  const query = new URL(req.url).searchParams;
  const jar = await cookies();
  const raw = jar.get(OAUTH_COOKIE)?.value;
  jar.delete(OAUTH_COOKIE);

  if (query.get("error")) redirect("/login?error=google-cancelled");

  let saved: { state?: string; next?: string } = {};
  try {
    saved = JSON.parse(Buffer.from(raw ?? "", "base64url").toString());
  } catch {}

  const code = query.get("code");
  if (!code || !saved.state || saved.state !== query.get("state"))
    redirect(`/login?error=google-failed&why=${raw ? "state" : "no-cookie"}`);

  let profile: Awaited<ReturnType<typeof googleProfile>>;
  try {
    profile = await googleProfile(req, code);
  } catch (e) {
    console.error("Google sign-in failed:", e);
    const why = String(e).match(/invalid_client|invalid_grant|redirect_uri_mismatch/)?.[0] ?? "other";
    redirect(`/login?error=google-failed&why=${why}`);
  }

  if (!profile.email || !profile.verified) redirect("/login?error=google-unverified");

  let user =
    (await db.user.findFirst({ where: { googleId: profile.sub } })) ??
    (await db.user.findUnique({ where: { email: profile.email } }));

  if (!user) {
    user = await db.user.create({
      data: {
        name: profile.name || profile.email.split("@")[0],
        email: profile.email,
        googleId: profile.sub,
      },
    });
    await sendEmail({ to: user.email, subject: "Welcome to Ethereal Logistics!", html: welcomeEmail(user.name) });
  } else if (!user.googleId) {
    user = await db.user.update({ where: { id: user.id }, data: { googleId: profile.sub } });
  }

  await createSession(user.id);
  redirect(safeNext(saved.next) || homeFor(user.role));
}
