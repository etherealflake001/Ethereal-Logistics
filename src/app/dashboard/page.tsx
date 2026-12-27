import Link from "next/link";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { LABEL } from "@/lib/status";
import { naira } from "@/lib/pricing";

export default async function Dashboard() {
  const user = await requireUser("CUSTOMER");
  const list = await db.shipment.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } });
  const awaitingPayment = list.filter((s) => s.status === "PENDING_PAYMENT").length;
  const onTheWay = list.filter((s) => !["PENDING_PAYMENT", "DELIVERED"].includes(s.status)).length;
  const delivered = list.filter((s) => s.status === "DELIVERED").length;

  return (
    <div className="dashboard-page">
      <section className="dashboard-welcome rise">
        <div className="relative z-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#A94A24]">Your Ethereal space</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">Hello, {user.name.split(" ")[0]}<span className="text-[#E95D25]">.</span></h1>
          <p className="mt-3 max-w-lg text-base leading-7 text-dim">Everything you send, all in one place. Ready when you are.</p>
          <Link href="/book" className="btn mt-6">New booking <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="dashboard-orbit" aria-hidden="true"><span /><span /><span /></div>
        <div className="dashboard-welcome-mark" aria-hidden="true">E</div>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="dashboard-stat"><span className="dashboard-stat-icon">↗</span><p>All bookings</p><strong>{list.length}</strong><span className="text-xs text-dim">Every shipment you've booked</span></div>
        <div className="dashboard-stat dashboard-stat--pending"><span className="dashboard-stat-icon">◷</span><p>Awaiting payment</p><strong>{awaitingPayment}</strong><span className="text-xs text-dim">Complete payment to proceed</span></div>
        <div className="dashboard-stat dashboard-stat--moving"><span className="dashboard-stat-icon">➜</span><p>On the way</p><strong>{onTheWay}</strong><span className="text-xs text-dim">Payment confirmed; processing or in transit</span></div>
        <div className="dashboard-stat dashboard-stat--delivered"><span className="dashboard-stat-icon">✓</span><p>Delivered</p><strong>{delivered}</strong><span className="text-xs text-dim">Safely completed</span></div>
      </section>

      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#E95D25]">Your activity</p>
            <h2 className="mt-2 text-3xl font-bold">Recent bookings</h2>
          </div>
          <Link href="/book" className="text-sm font-semibold underline decoration-[#FF6B2C] underline-offset-4 transition-colors hover:text-[#E95D25]">Send something new ↗</Link>
        </div>

        {list.length === 0 ? (
          <div className="dashboard-empty mt-6">
            <div className="dashboard-empty-icon" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="46" height="46" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m10 22 22-12 22 12v25L32 59 10 47z"/><path d="m10 22 22 13 22-13M32 35v24M21 16l22 13"/>
              </svg>
            </div>
            <h3 className="mt-5 text-2xl font-bold">Your first delivery starts here.</h3>
            <p className="mx-auto mt-2 max-w-md leading-7 text-dim">No bookings yet. Get a price in a few steps and we’ll take it from there.</p>
            <Link href="/book" className="btn mt-6">Create your first booking <span aria-hidden="true">↗</span></Link>
          </div>
        ) : (
          <ul className="dashboard-bookings mt-6">
            {list.map((s) => (
              <li key={s.id} className="dashboard-booking">
                <div className="min-w-0">
                  <Link href={`/track?id=${s.trackingId}`} className="font-semibold text-slate-900 underline decoration-[#FF6B2C] underline-offset-4">{s.trackingId}</Link>
                  <p className="mt-1 truncate text-sm text-slate-500">{s.pickup} <span className="text-[#E95D25]">→</span> {s.dropoff}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <span className="font-semibold text-slate-900">{naira(s.price)}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700">{LABEL[s.status]}</span>
                  {s.status === "PENDING_PAYMENT" && <Link href={`/pay/${s.trackingId}`} className="btn !min-h-9 !px-4 !py-1.5 text-sm">Pay now</Link>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
