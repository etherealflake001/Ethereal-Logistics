import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { appUrl, googleAuthUrl, googleConfigured, OAUTH_COOKIE, safeNext } from "@/lib/google";

// Step 1: send the visitor to Google.
export async function GET(req: Request) {
  if (!googleConfigured()) redirect("/login?error=google-not-set-up");

  // The sign-in cookie only works if we start on the same address Google returns to.
  const home = appUrl(req);
  const here = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (here && new URL(home).host !== here) redirect(`${home}/api/auth/google${new URL(req.url).search}`);

  const state = randomBytes(16).toString("hex");
  const next = safeNext(new URL(req.url).searchParams.get("next"));

  (await cookies()).set(
    OAUTH_COOKIE,
    Buffer.from(JSON.stringify({ state, next })).toString("base64url"),
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 10,
    }
  );

  redirect(googleAuthUrl(req, state));
}
