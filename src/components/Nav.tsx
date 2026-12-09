
import Link from "next/link";
import { getUser, homeFor } from "@/lib/session";
import { logout } from "@/app/actions";

export default async function Nav() {
  const user = await getUser();

  const link =
    "relative py-2 text-sm font-medium text-[#263746] transition-all duration-300 hover:text-[#173B38] hover:-translate-y-0.5 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#E9AD35] after:transition-all after:duration-300 hover:after:w-full";

  return (
    <header className="sticky top-0 z-50 border-b border-[#173B38]/10 bg-[#F5F3EA]/90 shadow-[0_4px_24px_rgba(23,59,56,0.05)] backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-4">

        <Link
          href="/"
          className="group flex flex-col leading-none transition-transform duration-500 hover:scale-[1.03]"
          aria-label="Ethereal Logistics Home"
        >
          <span
            className="font-bold text-3xl tracking-tight text-[#173B38] transition-colors duration-300 group-hover:text-[#B98520]"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            ETHEREAL
          </span>

          <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.38em] text-[#65733D] transition-all duration-500 group-hover:tracking-[0.48em]">
            Logistics
          </span>

          <span className="mt-2 h-[2px] w-0 bg-[#E9AD35] transition-all duration-500 group-hover:w-full" />
        </Link>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">

          <Link href="/#services" className={`${link} hidden sm:inline`}>
            Services
          </Link>

          <Link href="/#about" className={`${link} hidden sm:inline`}>
            About
          </Link>

          <Link href="/#contact" className={`${link} hidden sm:inline`}>
            Contact
          </Link>

          <Link href="/book" className={link}>
            Get a quote
          </Link>

          <Link href="/track" className={link}>
            Track
          </Link>

          {user ? (
            <>
              <Link href={homeFor(user.role)} className={link}>
                {user.role === "STAFF"
                  ? "Staff"
                  : user.role === "RIDER"
                    ? "My jobs"
                    : "My bookings"}
              </Link>

              <form action={logout}>
                <button className="rounded-full border border-[#173B38]/20 px-4 py-2 text-sm font-semibold text-[#173B38] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E9AD35] hover:bg-[#173B38] hover:text-[#F5F3EA] hover:shadow-lg">
                  Log out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className={link}>
                Log in
              </Link>

              <Link
                href="/register"
                className="group relative overflow-hidden rounded-full bg-[#173B38] px-5 py-2 text-sm font-semibold text-[#F5F3EA] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#24534D] hover:shadow-[0_8px_24px_rgba(23,59,56,0.2)]"
              >
                <span className="relative z-10 transition-colors duration-300 group-hover:text-[#E9AD35]">
                  Create account
                </span>
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
