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
          <svg className="logo" width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="9" fill="#FF6B2C" />
            <path d="M22 9H13a4 4 0 0 0-4 4v6a4 4 0 0 0 4 4h9M9 16h9" fill="none" stroke="#1D1D1F" strokeWidth="3.4" strokeLinecap="round" />
            <circle className="logo-dot" cx="23" cy="16" r="2.6" fill="#fff" />
          </svg>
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
