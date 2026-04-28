import type { Metadata } from "next";
import { Syne, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Munchies Kebab | Late Night Kebabs in Cheltenham, Melbourne",
  description:
    "Munchies Kebab is Melbourne's ultimate late-night kebab shop in Cheltenham. Handcrafted wraps, pita pockets, HSP munch boxes and more. Open until 3am.",
  keywords: [
    "kebab",
    "cheltenham",
    "melbourne",
    "late night food",
    "munchies kebab",
    "hsp",
    "wrap",
    "pita",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-bg text-foreground">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
