import Link from "next/link";
import { getUser, homeFor } from "@/lib/session";
import { logout } from "@/app/actions";

export default async function Nav() {
  const user = await getUser();
  const link = "hover:text-white";
  return (
    <header className="border-b border-line">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4">
        <Link href="/" className="flex items-center gap-2 font-display text-2xl font-bold text-white">
          <span className="h-5 w-1.5 bg-brand" aria-hidden />
          Ethereal
        </Link>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <Link href="/#services" className={`${link} hidden sm:inline`}>Services</Link>
          <Link href="/#about" className={`${link} hidden sm:inline`}>About</Link>
          <Link href="/#contact" className={`${link} hidden sm:inline`}>Contact</Link>
          <Link href="/book" className={link}>Get a quote</Link>
          <Link href="/track" className={link}>Track</Link>
          {user ? (
            <>
              <Link href={homeFor(user.role)} className={link}>
                {user.role === "STAFF" ? "Staff" : user.role === "RIDER" ? "My jobs" : "My bookings"}
              </Link>
              <form action={logout}>
                <button className="btn-ghost !px-4 !py-1.5">Log out</button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className={link}>Log in</Link>
              <Link href="/register" className="btn !px-4 !py-1.5">Create account</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
