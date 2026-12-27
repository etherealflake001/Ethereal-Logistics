import Link from "next/link";
import SideMenu from "@/components/SideMenu";
import KeepAlive from "@/components/KeepAlive";
import { getUser, homeFor } from "@/lib/session";

const LINKS: [string, string][] = [
  ["/track", "Track a parcel"],
  ["/book", "Get a price"],
  ["/book?type=international", "International"],
  ["/#services", "Our services"],
  ["/#contact", "Contact"],
];

export default async function Nav() {
  const user = await getUser();

  return (
    <header className="site-header sticky top-0 z-50 border-b border-transparent bg-white/85 text-[#1D1D1F] backdrop-blur-xl transition-colors">
      <nav aria-label="Main" className="wrap flex items-center gap-4 py-2.5">
        <Link href="/" className="mr-auto flex min-h-11 items-center gap-2.5 text-lg font-bold tracking-tight transition-opacity hover:opacity-70">
          <img src="/icon.svg" alt="" width={32} height={32} />
          Ethereal Logistics
        </Link>
        {user ? (
          <KeepAlive />
        ) : (
          <Link href="/login" className="btn !min-h-10 !py-2 text-sm">Log in</Link>
        )}
        <SideMenu links={LINKS} accountHref={user ? homeFor(user.role) : undefined} userName={user?.name} />
      </nav>
    </header>
  );
}
