import type { Metadata } from "next";
import { Unbounded, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

const display = Unbounded({ subsets: ["latin"], weight: ["400", "600", "800"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: {
    default: "VoltFix — Elektron texnika ta'miri: xizmatlar va narxlar jadvali",
    template: "%s · VoltFix",
  },
  description:
    "Elektron texnika ta'miri: smartfon, noutbuk, televizor, maishiy texnika. Xizmatlar va narxlar jadvali, narx kalkulyatori, ustalar. Muallif: Rasulov Akbar.",
  authors: [{ name: "Rasulov Akbar" }],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='8' fill='%23111'/><path d='M18 4 8 18h7l-2 10 11-15h-7z' fill='%23d4ff3a'/></svg>",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <Nav />
        {children}
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
