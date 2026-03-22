import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Chiken Stop",
  description: "Chiken Stop",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased gap-4`}
      >
        <header className="text-[var(--color-accent-secondary)] bg-[var(--color-accent-primary)] text-2xl p-4 py-2">
          <Link href="/">
            CHIKEN STOP
          </Link>
        </header>
        {children}
      </body>
    </html>
  );
}
