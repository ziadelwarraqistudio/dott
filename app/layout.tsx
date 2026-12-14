import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-dott" });

export const metadata: Metadata = {
  title: "DOTT | Clear financial operations",
  description:
    "Bring revenue, expenses, invoices, and recent activity into one clear workspace with DOTT.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
