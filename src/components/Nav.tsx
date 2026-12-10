
import Link from "next/link";
import { getUser, homeFor } from "@/lib/session";
import { logout } from "@/app/actions";

export default async function Nav() {
  const user = await getUser();

  const links =
    "group relative py-2 text-sm font-medium text-[#E7EDE8] transition-colors duration-300 hover:text-[#E9AD35] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#E9AD35] after:transition-all after:duration-300 hover:after:w-full";

  const mobileLinks =
    "block rounded-xl px-4 py-3 text-sm font-medium text-[#173B38] transition-colors hover:bg-[#E9AD35]/15";

  const internationalLink = "/book?type=international";

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#173B38]/95 shadow-[0_8px_30px_rgba(10,35,32,0.16)] backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">

        {/* BRAND */}
        <Link
          href="/"
          aria-label="Ethereal Logistics Home"
          className="group flex shrink-0 flex-col leading-none"
        >
          <span
            className="text-3xl font-bold tracking-[0.04em] text-[#F5F3EA] transition-colors duration-300 group-hover:text-[#E9AD35] md:text-4xl"
            style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
          >
            ETHEREAL
          </span>

          <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.43em] text-[#E9AD35]">
            LOGISTICS
          </span>

          <span className="mt-2 h-[2px] w-8 bg-[#E9AD35] transition-all duration-500 group-hover:w-full" />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-7 lg:flex">

          <Link href="/#services" className={links}>
            Services
          </Link>

          <Link href="/#about" className={links}>
            About
          </Link>

          <Link href="/#contact" className={links}>
            Contact
          </Link>

          <Link href="/track" className={links}>
            Track shipment
          </Link>

          <Link href={internationalLink} className={links}>
            International shipment
          </Link>

          {user ? (
            <>
              <Link href={homeFor(user.role)} className={links}>
                {user.role === "STAFF"
                  ? "Staff dashboard"
                  : user.role === "RIDER"
                    ? "My jobs"
                    : "My bookings"}
              </Link>

              <form action={logout}>
                <button
                  type="submit"
                  className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:border-[#E9AD35] hover:bg-white/10 hover:text-[#E9AD35]"
                >
                  Log out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className={links}>
                Log in
              </Link>

              <Link
                href="/register"
                className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 hover:border-[#E9AD35] hover:bg-white/10 hover:text-[#E9AD35]"
              >
                Create account
              </Link>
            </>
          )}

          <Link
            href="/book"
            className="group inline-flex items-center gap-2 rounded-full bg-[#E9AD35] px-6 py-3 text-sm font-bold text-[#173B38] shadow-[0_5px_20px_rgba(233,173,53,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F5C45D] hover:shadow-[0_8px_25px_rgba(233,173,53,0.3)]"
          >
            Get a quote
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        {/* MOBILE MENU */}
        <div className="flex items-center gap-3 lg:hidden">

          <Link
            href="/book"
            className="rounded-full bg-[#E9AD35] px-4 py-2.5 text-xs font-bold text-[#173B38] transition-all hover:bg-[#F5C45D]"
          >
            Get a quote
          </Link>

          <details className="relative">
            <summary
              aria-label="Open navigation menu"
              className="flex h-11 w-11 cursor-pointer list-none flex-col items-center justify-center gap-1.5 rounded-xl border border-white/20 transition-colors hover:bg-white/10 [&::-webkit-details-marker]:hidden"
            >
              <span className="h-0.5 w-5 rounded-full bg-[#E9AD35]" />
              <span className="h-0.5 w-5 rounded-full bg-[#F5F3EA]" />
              <span className="h-0.5 w-5 rounded-full bg-[#E9AD35]" />
            </summary>

            <div className="absolute right-0 top-14 z-50 w-72 rounded-2xl border border-[#173B38]/10 bg-[#F5F3EA] p-3 shadow-[0_15px_45px_rgba(0,0,0,0.2)]">

              <div className="border-b border-[#173B38]/10 px-4 pb-3 pt-2">
                <p className="text-xs font-bold tracking-[0.2em] text-[#B98520]">
                  ETHEREAL LOGISTICS
                </p>
                <p className="mt-1 text-xs text-[#68736E]">
                  Moving beyond borders.
                </p>
              </div>

              <div className="mt-2 space-y-1">
                <Link href="/" className={mobileLinks}>
                  Home
                </Link>

                <Link href="/#services" className={mobileLinks}>
                  Services
                </Link>

                <Link href="/#about" className={mobileLinks}>
                  About
                </Link>

                <Link href="/#contact" className={mobileLinks}>
                  Contact
                </Link>

                <Link href="/track" className={mobileLinks}>
                  Track shipment
                </Link>

                <Link href={internationalLink} className={mobileLinks}>
                  🌍 International shipment
                </Link>

                {user ? (
                  <>
                    <Link href={homeFor(user.role)} className={mobileLinks}>
                      {user.role === "STAFF"
                        ? "Staff dashboard"
                        : user.role === "RIDER"
                          ? "My jobs"
                          : "My bookings"}
                    </Link>

                    <form action={logout}>
                      <button
                        type="submit"
                        className="w-full rounded-xl px-4 py-3 text-left text-sm font-semibold text-red-700 transition-colors hover:bg-red-50"
                      >
                        Log out
                      </button>
                    </form>
                  </>
                ) : (
                  <>
                    <Link href="/login" className={mobileLinks}>
                      Log in
                    </Link>

                    <Link href="/register" className={mobileLinks}>
                      Create account
                    </Link>
                  </>
                )}
              </div>

              <div className="mt-3 rounded-xl bg-[#173B38] px-4 py-3">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-[#E9AD35]">
                  BEYOND BORDERS
                </p>
                <p className="mt-1 text-xs text-white/70">
                  Local care. Global ambition.
                </p>
              </div>
            </div>
          </details>
        </div>
      </nav>

      {/* AMBER ACCENT */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#E9AD35] to-transparent opacity-70" />
    </header>
  );
        }
