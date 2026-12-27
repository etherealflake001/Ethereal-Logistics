"use client";

import Link from "next/link";
import { company } from "@/lib/company";

export default function Footer() {
  const link = "w-fit py-1 transition-transform hover:translate-x-1.5 hover:text-black";
  return (
    <footer className="relative overflow-hidden border-t border-line bg-[#F5F5F7] text-[#424245]"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(350px_circle_at_var(--x,80%)_var(--y,0%),rgb(255_107_44/.14),transparent)]" />
      <div className="wrap relative pb-28 pt-16">
        <h2 className="text-4xl font-bold text-[#1D1D1F] sm:text-6xl">Got something to send?</h2>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/book" className="btn">Get a price</Link>
        </div>
        <div className="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
          <nav aria-label="Footer" className="flex flex-col">
            <Link className={link} href="/track">Track a parcel</Link>
            <Link className={link} href="/book?type=international">International quote</Link>
            <Link className={link} href="/privacy">Privacy policy</Link>
            <Link className={link} href="/terms">Terms</Link>
            <Link className={link} href="/delivery-refunds">Delivery and refunds</Link>
          </nav>
          <p>{company.address}<br />Open {company.hours}</p>
          <div className="flex flex-col items-start sm:items-end">
            <button className={link} onClick={() => scrollTo({ top: 0 })}>Back to top</button>
            <button className={link} onClick={() => window.dispatchEvent(new Event("eth-cookies"))}>Cookie settings</button>
            <p className="mt-2 text-sm">© {new Date().getFullYear()} {company.name}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
