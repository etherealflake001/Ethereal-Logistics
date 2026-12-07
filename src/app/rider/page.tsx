import { db } from "@/lib/db";
import { requireUser } from "@/lib/session";
import { setStatus } from "@/app/actions";
import { LABEL, STEPS } from "@/lib/status";
import { LIVE } from "@/lib/live";
import ShareLocation from "@/components/ShareLocation";

const navTo = (address: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;

export default async function RiderPage() {
  const user = await requireUser("RIDER");
  const jobs = await db.shipment.findMany({
    where: { riderId: user.id, status: { notIn: ["PENDING_PAYMENT", "DELIVERED"] } },
    orderBy: { createdAt: "asc" },
  });

  return (
    <div className="mx-auto max-w-lg">
      <h1 className="text-4xl font-bold">My jobs</h1>
      {jobs.length === 0 ? (
        <p className="mt-6">No jobs assigned right now. Staff will assign parcels to you.</p>
      ) : (
        <ul className="mt-6 space-y-6">
          {jobs.map((s) => (
            <li key={s.id} className="border border-line bg-panel p-5">
              <p className="font-display text-3xl font-bold text-white">{s.trackingId}</p>
              <dl className="mt-3 space-y-3 text-sm">
                {[["Pickup", s.pickup], ["Drop-off", s.dropoff]].map(([k, addr]) => (
                  <div key={k}>
                    <dt className="text-dim">{k}</dt>
                    <dd className="text-white">{addr}</dd>
                    <a href={navTo(addr)} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                      Navigate
                    </a>
                  </div>
                ))}
                <div>
                  <dt className="text-dim">Weight</dt>
                  <dd className="text-white">{s.weightKg} kg</dd>
                </div>
              </dl>
              <form action={setStatus} className="mt-4 flex gap-2">
                <input type="hidden" name="id" value={s.id} />
                <select name="status" defaultValue={s.status === "PAID" ? "PICKED_UP" : s.status} aria-label="Status"
                  className="flex-1 border border-line bg-black px-2 py-2 text-white">
                  {STEPS.slice(1).map((st) => (
                    <option key={st} value={st}>{LABEL[st]}</option>
                  ))}
                </select>
                <button className="btn">Update</button>
              </form>
              {LIVE.includes(s.status) ? (
                <ShareLocation trackingId={s.trackingId} />
              ) : (
                <p className="mt-3 text-sm text-dim">Set the status to Picked up to start sharing your location.</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
