import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import Nav from "@/components/Nav";
import MotionController from "@/components/MotionController";
import { company } from "@/lib/company";
import Footer from "@/components/Footer";
import Cookies from "@/components/Cookies";
import WhatsApp from "@/components/WhatsApp";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--f-sans" });

export const metadata: Metadata = {
  title: company.name,
  description: "Parcel delivery across Nigeria and overseas, with a tracking ID for every shipment. Based in Enugu.",
  icons: { icon: "/icon.svg", apple: "/icon-192.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body className="overflow-x-clip">
        <MotionController />
        <Nav />
        <main className="wrap min-h-[70vh] py-10">{children}</main>
        <Footer />
        <Cookies />
        <WhatsApp />
      </body>
    </html>
  );
}
