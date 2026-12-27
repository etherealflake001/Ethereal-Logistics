import Link from "next/link";
import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { assignRider, setStatus } from "@/app/actions";
import { LABEL, STEPS } from "@/lib/status";
import { naira } from "@/lib/pricing";
import AddRiderForm from "@/components/AddRiderForm";

const select = "border border-line bg-white px-2 py-1.5 text-brand";
const small = "border border-silver/50 px-3 py-1.5 text-brand hover:border-brand";

export default async function StaffPage() {
  await requireUser("STAFF");
  const [list, riders, quotes] = await Promise.all([
    db.shipment.findMany({ include: { user: true }, orderBy: { createdAt: "desc" } }),
    db.user.findMany({ where: { role: "RIDER" }, orderBy: { name: "asc" } }),
    db.internationalQuoteRequest.findMany({ include: { user: true }, orderBy: { createdAt: "desc" } }),
  ]);

  return (
    <div>
      <h1 className="text-4xl font-bold">Dispatch</h1>
      <p className="mt-2 text-dim">
        {list.length} shipments and {riders.length} riders. Assign a rider, then update the status as a parcel moves.
      </p>

      <div className="mt-8 max-w-3xl">
        <AddRiderForm />
      </div>

      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[980px] text-left text-sm">
          <thead className="border-b border-line text-dim">
            <tr>
              {["Tracking ID", "Customer", "Route", "Price", "Rider", "Status"].map((h) => (
                <th key={h} className="py-2 pr-4 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {list.map((s) => (
              <tr key={s.id} className="border-b border-line align-top">
                <td className="py-3 pr-4">
                  <Link href={`/track?id=${s.trackingId}`} className="text-brand underline underline-offset-4">{s.trackingId}</Link>
                </td>
                <td className="py-3 pr-4">{s.user.name}</td>
                <td className="py-3 pr-4">{s.pickup} to {s.dropoff}</td>
                <td className="py-3 pr-4">{naira(s.price)}</td>
                {s.status === "PENDING_PAYMENT" ? (
                  <td className="py-3 text-dim" colSpan={2}>{LABEL.PENDING_PAYMENT}</td>
                ) : (
                  <>
                    <td className="py-3 pr-4">
                      <form action={assignRider} className="flex gap-2">
                        <input type="hidden" name="id" value={s.id} />
                        <select name="riderId" defaultValue={s.riderId ?? ""} aria-label="Rider" className={select}>
                          <option value="">Unassigned</option>
                          {riders.map((r) => (
                            <option key={r.id} value={r.id}>{r.name}</option>
                          ))}
                        </select>
                        <button className={small}>Assign</button>
                      </form>
                    </td>
                    <td className="py-3">
                      <form action={setStatus} className="flex gap-2">
                        <input type="hidden" name="id" value={s.id} />
                        <select name="status" defaultValue={s.status} aria-label="Status" className={select}>
                          {STEPS.map((st) => (
                            <option key={st} value={st}>{LABEL[st]}</option>
                          ))}
                        </select>
                        <button className={small}>Update</button>
                      </form>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {list.length === 0 && <p className="mt-6">No shipments yet.</p>}
      </div>

      <h2 className="mt-12 text-2xl font-bold">International quote requests</h2>
      {quotes.length === 0 && <p className="mt-3 text-dim">No requests yet.</p>}
      <ul className="mt-3">
        {quotes.map((q) => (
          <li key={q.id} className="border-b border-line py-4 text-sm">
            <p className="font-semibold">{q.reference}: {q.originCity}, {q.originCountry} to {q.destinationCity}, {q.destinationCountry}</p>
            <p>{{ AIR: "Air", OCEAN: "Sea", LAND: "Land" }[q.transportMode]}, {q.weightKg} kg. {q.cargoDescription}</p>
            <p className="text-dim">{q.user.name}, <a className="underline" href={`mailto:${q.user.email}`}>{q.user.email}</a>{q.customerNote ? `. Note: ${q.customerNote}` : ""}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
