import Link from "next/link";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { LABEL } from "@/lib/status";
import { naira } from "@/lib/pricing";

export default async function Dashboard() {
  const user = await requireUser("CUSTOMER");
  const list = await db.shipment.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl font-bold">Hello, {user.name.split(" ")[0]}</h1>
        <Link href="/book" className="btn">New booking</Link>
      </div>

      {list.length === 0 ? (
        <p className="mt-10">No bookings yet. Get a price and book your first delivery.</p>
      ) : (
        <ul className="mt-8 border-t border-line">
          {list.map((s) => (
            <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-4">
              <div>
                <Link href={`/track?id=${s.trackingId}`} className="font-semibold text-slate-900 underline underline-offset-4">
                  {s.trackingId}
                </Link>
                <p className="mt-1 text-sm text-slate-500">{s.pickup} to {s.dropoff}</p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <span className="font-semibold text-slate-900">{naira(s.price)}</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">{LABEL[s.status]}</span>
                {s.status === "PENDING_PAYMENT" && (
                  <Link href={`/pay/${s.trackingId}`} className="btn !px-4 !py-1.5">Pay now</Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
