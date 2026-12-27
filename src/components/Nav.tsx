import Link from "next/link";
import SideMenu from "@/components/SideMenu";
import KeepAlive from "@/components/KeepAlive";
import { getUser, homeFor } from "@/lib/session";
import { logout } from "@/app/actions";

const LINKS: [string, string][] = [["/track", "Track"], ["/book", "Get a price"], ["/book?type=international", "International"], ["/#contact", "Contact"]];

export default async function Nav() {
  const user = await getUser();
  const link = "inline-flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap underline-offset-8 hover:underline active:opacity-60 text-sm font-medium text-[#424245] hover:text-black";

  return (
    <header className="sticky top-0 z-50 border-b border-transparent bg-white/80 transition-colors [&.scrolled]:border-line text-[#1D1D1F] backdrop-blur-xl">
      <nav aria-label="Main" className="wrap flex flex-wrap items-center gap-x-4 gap-y-1 py-2">
        <Link href="/" className="mr-auto flex min-h-11 items-center hover:opacity-70 active:opacity-50 gap-2.5 text-lg font-bold">
          <img src="/icon.svg" alt="" width={32} height={32} />
          Ethereal Logistics
        </Link>
        {user ? (
          <div className="flex items-center gap-4">
            <KeepAlive />
            <Link href={homeFor(user.role)} className={link}>My account</Link>
            <form action={logout}><button className={link}>Log out</button></form>
          </div>
        ) : (
          <Link href="/login" className="btn !min-h-11 !py-2 text-sm">Log in</Link>
        )}
        <SideMenu links={LINKS} />
      </nav>
    </header>
  );
}
