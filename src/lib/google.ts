import { createRemoteJWKSet, jwtVerify } from "jose";

export const OAUTH_COOKIE = "eth_oauth";

const AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const JWKS = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));

const env = (name: string) => (process.env[name] ?? "").trim().replace(/^["']|["']$/g, "");

export const googleConfigured = () =>
  Boolean(env("GOOGLE_CLIENT_ID") && env("GOOGLE_CLIENT_SECRET"));

// APP_URL if it is usable, otherwise the address the request came in on.
export function appUrl(req: Request) {
  const here = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? new URL(req.url).host;
  const local = here.startsWith("localhost");
  let set = env("APP_URL");
  if (set && !/^https?:\/\//.test(set)) set = `https://${set}`;
  // A localhost value copied into the live settings would break sign-in, so ignore it there.
  if (set && (local || !set.includes("localhost"))) return new URL(set).origin;
  return `${local ? "http" : "https"}://${here}`;
}

export const redirectUri = (req: Request) => `${appUrl(req)}/api/auth/google/callback`;

// Only allow paths on this site after sign-in.
export function safeNext(next: string | null | undefined) {
  return next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\") ? next : "";
}

export function googleAuthUrl(req: Request, state: string) {
  const params = new URLSearchParams({
    client_id: env("GOOGLE_CLIENT_ID"),
    redirect_uri: redirectUri(req),
    response_type: "code",
    scope: "openid email profile",
    state,
    prompt: "select_account",
  });
  return `${AUTH_URL}?${params}`;
}

export async function googleProfile(req: Request, code: string) {
  const clientId = env("GOOGLE_CLIENT_ID");

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: env("GOOGLE_CLIENT_SECRET"),
      redirect_uri: redirectUri(req),
      grant_type: "authorization_code",
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Google token error: ${await res.text()}`);

  const { id_token } = (await res.json()) as { id_token?: string };
  if (!id_token) throw new Error("Google did not return an identity token.");

  // Checks the signature, the issuer and that the token was issued for this app.
  const { payload } = await jwtVerify(id_token, JWKS, {
    issuer: ["https://accounts.google.com", "accounts.google.com"],
    audience: clientId,
  });

  return {
    sub: String(payload.sub),
    email: String(payload.email ?? "").toLowerCase(),
    verified: payload.email_verified === true || payload.email_verified === "true",
    name: String(payload.name ?? "").trim(),
  };
}
