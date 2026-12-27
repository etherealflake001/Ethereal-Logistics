"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function SideMenu({ links }: { links: [string, string][] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  const [cross, setCross] = useState(false);
  const open = () => { setCross(true); setTimeout(() => ref.current?.showModal(), 250); };
  useEffect(() => {
    const line = () => document.querySelector("header")?.classList.toggle("scrolled", scrollY > 8);
    line();
    addEventListener("scroll", line, { passive: true });
    return () => removeEventListener("scroll", line);
  }, []);
  return (
    <>
      <button aria-label="Open menu" onClick={open} className="grid h-11 w-11 place-content-center gap-1.5 rounded-lg hover:bg-mist active:scale-95">
        {[0, 1, 2].map((i) => <span key={i} className={`block h-0.5 w-6 bg-[#1D1D1F] transition-all duration-300 ${cross ? ["translate-y-2 rotate-45", "opacity-0", "-translate-y-2 -rotate-45"][i] : ""}`} />)}
      </button>
      <dialog ref={ref} aria-label="Menu" className="drawer" onClose={() => setCross(false)} onClick={(e) => e.target === ref.current && close()}>
        <div className="flex h-full flex-col p-6">
          <button onClick={close} className="min-h-11 self-end font-semibold underline">Close</button>
          {links.map(([href, label], n) => (
            <Link key={href} href={href} onClick={close} style={{ animationDelay: `${120 + n * 70}ms` }} className="pop flex min-h-14 items-center border-b border-line text-xl font-semibold transition-[padding] hover:pl-2">{label}</Link>
          ))}
        </div>
      </dialog>
    </>
  );
}
