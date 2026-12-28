import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { profile } from "@/lib/profile";

const font = Schibsted_Grotesk({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: profile.name,
  description: profile.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={font.className}>
        <header className="top">
          <Link href="/">{profile.name}</Link>
          <nav aria-label="Main">
            <Link href="/#research">Research</Link>
            <Link href="/#papers">Papers</Link>
            <Link href="/cv/">CV</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
