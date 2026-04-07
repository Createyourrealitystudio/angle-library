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
  title: "Master Angle Library",
  description:
    "The complete catalog of every content angle for social media — 26 families, 197 angles, and the systems to use them.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans">
        <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-accent font-bold text-lg tracking-tight">
                ANGLES
              </span>
              <span className="text-muted text-sm hidden sm:inline">
                Master Library
              </span>
            </Link>
            <nav className="flex items-center gap-6 text-sm">
              <Link
                href="/families"
                className="text-muted hover:text-foreground transition-colors"
              >
                Families
              </Link>
              <Link
                href="/systems"
                className="text-muted hover:text-foreground transition-colors"
              >
                Systems
              </Link>
              <Link
                href="/search"
                className="text-muted hover:text-foreground transition-colors"
              >
                Search
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border py-8 text-center text-sm text-muted">
          <p>197 angles across 26 families. Built for production.</p>
        </footer>
      </body>
    </html>
  );
}
