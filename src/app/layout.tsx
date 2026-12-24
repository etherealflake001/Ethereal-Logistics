import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Archivo } from "next/font/google";
import Nav from "@/components/Nav";
import MotionController from "@/components/MotionController";
import { company } from "@/lib/company";
import "./globals.css";

const sans = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--f-sans" });

export const metadata: Metadata = {
  title: company.name,
  description: "Parcel delivery from Enugu across Nigeria, with a tracking ID for every shipment.",
  icons: { icon: "/icon.svg", apple: "/icon-192.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body className="overflow-x-clip">
        <MotionController />
        <Nav />
        <main className="wrap min-h-[70vh] py-10">{children}</main>
        <footer className="bg-[#0E0F11] text-[#C9CDD2]">
          <div className="wrap flex flex-wrap justify-between gap-6 py-10 text-sm">
            <p>© {new Date().getFullYear()} {company.name}<br />{company.address}</p>
            <p><a href={`tel:${company.phone.replace(/\s/g, "")}`}>{company.phone}</a><br />Open {company.hours}</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
