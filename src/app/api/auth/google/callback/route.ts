
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { googleProfile, OAUTH_COOKIE, safeNext } from "@/lib/google";
import { createSession, homeFor } from "@/lib/session";

// Step 2: Google sends the visitor back here with a one-time code.
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const jar = await cookies();

  // Read and validate the saved OAuth state.
  let saved: { state?: string; next?: string } | null = null;

  try {
    const raw = jar.get(OAUTH_COOKIE)?.value;

    saved = raw
      ? JSON.parse(Buffer.from(raw, "base64url").toString("utf8"))
      : null;
  } catch (error) {
    console.error("GOOGLE OAUTH COOKIE ERROR:", error);
    saved = null;
  }

  // OAuth state must only be used once.
  jar.delete(OAUTH_COOKIE);

  // Handle Google cancellation.
  if (params.get("error")) {
    console.error(
      "GOOGLE SIGN-IN CANCELLED:",
      params.get("error")
    );

    return redirect("/login?error=google-cancelled");
  }

  const code = params.get("code");
  const returnedState = params.get("state");

  // Validate the authorization code and state.
  if (
    !saved?.state ||
    !code ||
    !returnedState ||
    returnedState !== saved.state
  ) {
    console.error("GOOGLE OAUTH STATE VALIDATION FAILED");

    return redirect("/login?error=google-failed");
  }

  // Exchange Google's authorization code for the user profile.
  let google: Awaited<ReturnType<typeof googleProfile>>;

  try {
    google = await googleProfile(req, code);
  } catch (error) {
    console.error("GOOGLE AUTHENTICATION ERROR:", error);

    return redirect("/login?error=google-failed");
  }

  // Verify Google's returned identity.
  if (!google.sub || !google.email || !google.verified) {
    console.error("GOOGLE ACCOUNT VERIFICATION FAILED");

    return redirect("/login?error=google-unverified");
  }

  try {
    // Find an existing account by Google ID first, then email.
    let user =
      (await db.user.findFirst({
        where: { googleId: google.sub },
      })) ??
      (await db.user.findUnique({
        where: { email: google.email },
      }));

    if (user) {
      // Prevent linking a different Google account to an existing account.
      if (user.googleId && user.googleId !== google.sub) {
        console.error("GOOGLE ACCOUNT LINK CONFLICT");

        return redirect("/login?error=google-failed");
      }

      // Link Google to an existing email account.
      if (!user.googleId) {
        user = await db.user.update({
          where: { id: user.id },
          data: { googleId: google.sub },
        });
      }
    } else {
      // New Google registrations are always customers.
      // Staff accounts must still use the staff registration process.
      user = await db.user.create({
        data: {
          name: google.name || google.email.split("@")[0],
          email: google.email,
          googleId: google.sub,
          role: "CUSTOMER",
        },
      });
    }

    // Create the authenticated session.
    await createSession(user.id);

    // Redirect to the requested safe destination or role homepage.
    return redirect(
      safeNext(saved.next) || homeFor(user.role)
    );
  } catch (error) {
    console.error("GOOGLE DATABASE OR SESSION ERROR:", error);

    return redirect("/login?error=google-failed");
  }
}
  
