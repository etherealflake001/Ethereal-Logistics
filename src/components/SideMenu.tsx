"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { logout } from "@/app/actions";

export default function SideMenu({
  links,
  accountHref,
  userName,
}: {
  links: [string, string][];
  accountHref?: string;
  userName?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  const [cross, setCross] = useState(false);
  const [progress, setProgress] = useState(0);
  const open = () => {
    setCross(true);
    ref.current?.showModal();
  };

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      document.querySelector("header")?.classList.toggle("scrolled", window.scrollY > 8);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>
      <button
        aria-label={cross ? "Close menu" : "Open menu"}
        aria-expanded={cross}
        onClick={() => (ref.current?.open ? close() : open())}
        className="menu-trigger grid h-11 w-11 shrink-0 place-content-center gap-1.5 rounded-xl hover:bg-mist active:scale-95"
      >
        {[0, 1, 2].map((i) => (
          <span key={i} className={`block h-0.5 w-6 rounded-full bg-[#1D1D1F] transition-all duration-300 ${cross ? ["translate-y-2 rotate-45", "opacity-0", "-translate-y-2 -rotate-45"][i] : ""}`} />
        ))}
      </button>
      <dialog
        ref={ref}
        aria-label="Navigation menu"
        className="drawer"
        onClose={() => setCross(false)}
        onClick={(e) => e.target === ref.current && close()}
      >
        <div className="flex h-full flex-col overflow-y-auto p-6 sm:p-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-dim">Navigation</p>
              <p className="mt-1 text-xl font-bold">Explore Ethereal</p>
            </div>
            <button onClick={close} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full bg-mist text-2xl transition-transform hover:rotate-90">×</button>
          </div>

          {accountHref && (
            <div className="mb-7 rounded-2xl bg-[#F5F5F7] p-4">
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-dim">Your account</p>
              {userName && <p className="mt-1 font-semibold">{userName}</p>}
              <Link href={accountHref} onClick={close} className="mt-3 flex min-h-12 items-center gap-3 rounded-xl bg-white px-4 font-semibold shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#FFF0E8] text-[#E95D25]" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/></svg>
                </span>
                Account home
                <span className="ml-auto text-dim">↗</span>
              </Link>
              <form action={logout} className="mt-2">
                <button className="flex min-h-11 w-full items-center rounded-xl px-4 text-sm font-medium text-dim transition-colors hover:bg-white hover:text-[#C2410C]">Log out <span className="ml-auto">→</span></button>
              </form>
            </div>
          )}

          <div className="flex-1">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[.16em] text-dim">Discover</p>
            {links.map(([href, label], n) => (
              <Link
                key={href}
                href={href}
                onClick={close}
                style={{ animationDelay: `${n * 65}ms` }}
                className="menu-link pop flex min-h-14 items-center border-b border-line text-xl font-semibold transition-[padding,color] hover:pl-2 hover:text-[#E95D25]"
              >
                {label}<span className="ml-auto text-sm text-dim">↗</span>
              </Link>
            ))}
          </div>
          <div className="mt-8 rounded-2xl bg-[#1D1D1F] p-5 text-white">
            <p className="text-sm text-white/65">Need to send something?</p>
            <p className="mt-1 text-xl font-semibold">Let’s get it moving.</p>
            <Link href="/book" onClick={close} className="mt-4 inline-flex min-h-11 items-center rounded-full bg-[#FF6B2C] px-5 font-semibold text-[#1D1D1F] transition-transform hover:scale-[1.03]">Start a booking <span className="ml-2">↗</span></Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
