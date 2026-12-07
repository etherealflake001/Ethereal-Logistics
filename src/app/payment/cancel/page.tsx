import Link from "next/link";

export default async function CancelPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  return (
    <div className="mx-auto max-w-lg">
      <h1 className="text-4xl font-bold">Payment cancelled</h1>
      <p className="mt-4">You have not been charged. Your booking is saved and waits for payment.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        {id && <Link href={`/pay/${id}`} className="btn">Pay now</Link>}
        <Link href="/dashboard" className="btn-ghost">My bookings</Link>
      </div>
    </div>
  );
}
