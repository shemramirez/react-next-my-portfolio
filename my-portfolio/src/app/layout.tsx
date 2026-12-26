import en from "@/locales/en.json";
import { contact } from "@/data/contact";
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: en.metadata.default, template: en.metadata.template },
  description: en.metadata.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="mx-auto flex min-h-screen max-w-6xl flex-col bg-[#faf9f4] px-5 font-sans text-[#123c34] sm:px-10">
        <header className="flex items-center justify-between border-b border-black/15 py-6">
          <Link href="/" aria-label={en.navigation.homeLabel} className="text-2xl font-black tracking-tighter">
            SR<span className="text-[#dd552c]">.</span>
          </Link>
          <nav className="flex items-center gap-5 text-sm font-medium sm:gap-9">
            <Link href="/">{en.navigation.home}</Link>
            <Link href="/about">{en.navigation.about}</Link>
            <Link href="/projects">{en.navigation.projects}</Link>
          </nav>
        </header>
        <main className="flex-1 py-14 sm:py-20">{children}</main>
        <footer className="flex flex-wrap justify-between gap-3 border-t border-black/15 py-8 text-sm">
          <span>Shem Ramirez · {contact.location}</span>
          <a href={`mailto:${contact.email}`}>{contact.email} ↗</a>
        </footer>
      </body>
    </html>
  );
}
