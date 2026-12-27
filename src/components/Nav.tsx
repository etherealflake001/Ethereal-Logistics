import Link from "next/link";
import KeepAlive from "@/components/KeepAlive";
import { getUser, homeFor } from "@/lib/session";
import { logout } from "@/app/actions";

export default async function Nav() {
  const user = await getUser();
  const link = "whitespace-nowrap py-2 text-sm font-medium text-[#424245] hover:text-black";

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/80 text-[#1D1D1F] backdrop-blur-xl">
      <nav aria-label="Main" className="wrap flex flex-wrap items-center gap-x-6 gap-y-1 py-3">
        <Link href="/" className="mr-auto flex items-center gap-2.5 text-lg font-bold">
          <img src="/icon.svg" alt="" width={32} height={32} />
          Ethereal Logistics
        </Link>
        <div className="order-last flex w-full gap-5 overflow-x-auto md:order-none md:w-auto">
          <Link href="/track" className={link}>Track</Link>
          <Link href="/book" className={link}>Get a price</Link>
          <Link href="/book?type=international" className={link}>International</Link>
          <Link href="/#contact" className={link}>Contact</Link>
        </div>
        {user ? (
          <div className="flex items-center gap-4">
            <KeepAlive />
            <Link href={homeFor(user.role)} className={link}>My account</Link>
            <form action={logout}><button className={link}>Log out</button></form>
          </div>
        ) : (
          <Link href="/login" className="btn !min-h-9 !py-1.5 text-sm">Log in</Link>
        )}
      </nav>
    </header>
  );
}
