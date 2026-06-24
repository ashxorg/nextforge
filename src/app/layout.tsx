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
  title: {
    default: "NextForge",
    template: "%s | NextForge",
  },
  description:
    "A Next.js product and documentation hub built with App Router, static data, dynamic routes, SEO, and client-side interactivity.",
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/docs", label: "Docs" },
  { href: "/pricing", label: "Pricing" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <div className="min-h-screen bg-slate-950 text-slate-100">
          <header className="border-b border-white/10">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
              <Link href="/" className="text-xl font-bold tracking-tight">
                NextForge
              </Link>

              <div className="flex items-center gap-5 text-sm text-slate-300">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </nav>
          </header>

          {children}

          <footer className="border-t border-white/10">
            <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
              <p>Built with Next.js App Router, TypeScript, and Tailwind CSS.</p>
              <p>No backend. No database. Static-first architecture.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}