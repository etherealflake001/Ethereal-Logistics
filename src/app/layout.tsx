
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Barlow_Condensed, IBM_Plex_Sans } from "next/font/google";
import Nav from "@/components/Nav";
import MotionController from "@/components/MotionController";
import { company } from "@/lib/company";
import "./globals.css";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--f-display",
});

const body = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--f-body",
});

export const metadata: Metadata = {
  title: company.name,
  icons: {
    icon: "/icon-192.png",
    apple: "/icon-192.png",
  },
  description: "Door-to-door delivery with a tracking ID for every shipment.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <MotionController />
        <Nav />

        <main className="mx-auto min-h-[70vh] max-w-6xl px-5 py-10">
          {children}
        </main>

        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-8 gap-y-2 px-5 py-8 text-sm text-dim">
            <p>
              © {new Date().getFullYear()} {company.name}
            </p>
            <p>{company.email}</p>
            <p>{company.phone}</p>

            {company.socials.map(([label, url]) => (
              <a
                key={label}
                href={url}
                className="hover:text-white transition-colors duration-300"
              >
                {label}
              </a>
            ))}
          </div>
        </footer>
      </body>
    </html>
  );
}
