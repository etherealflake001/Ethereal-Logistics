import { createSession, getUser } from "@/lib/session";

// Keeps someone signed in while the site is on their screen.
export async function POST() {
  const user = await getUser();
  if (!user) return new Response(null, { status: 401 });
  await createSession(user.id);
  return new Response(null, { status: 204 });
}
