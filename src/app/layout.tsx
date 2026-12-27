import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import Nav from "@/components/Nav";
import MotionController from "@/components/MotionController";
import { company } from "@/lib/company";
import Footer from "@/components/Footer";
import Cookies from "@/components/Cookies";
import WhatsApp from "@/components/WhatsApp";
import Transitions from "@/components/Transitions";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--f-sans" });

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(site ? `https://${site}` : "http://localhost:3000"),
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: company.name, title: company.name, description: "Parcels and freight by land, sea and air. Book and track online.", images: ["/videos/poster.jpg"] },
  title: company.name,
  description: "Parcel delivery across Nigeria and overseas, with a tracking ID for every shipment. Based in Enugu.",
  icons: { icon: "/icon.svg", apple: "/icon-192.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body className="overflow-x-clip">
        <MotionController />
        <Transitions />
        <Nav />
        <main className="wrap min-h-[70vh] py-10">{children}</main>
        <Footer />
        <Cookies />
        <WhatsApp />
      </body>
    </html>
  );
}
