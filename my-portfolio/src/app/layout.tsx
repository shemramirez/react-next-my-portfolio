import en from "@/locales/en.json";
import { contact } from "@/data/contact";
import type { Metadata } from "next";
import Link from "next/link";
import { NightSwitch, PixelBrand } from "@/components/PixelBrand";
import { PixelHorizon } from "@/components/PixelHorizon";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: en.metadata.default, template: en.metadata.template },
  description: en.metadata.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col font-sans">
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 py-5 sm:px-10">
          <Link href="/" aria-label={en.navigation.homeLabel}><PixelBrand /></Link>
          <nav className="flex items-center gap-3 font-mono text-xs font-bold sm:gap-8 sm:text-sm">
            <Link href="/">{en.navigation.home}</Link>
            <Link href="/about">{en.navigation.about}</Link>
            <Link href="/projects">{en.navigation.projects}</Link>
            <NightSwitch />
          </nav>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-10 pb-6 sm:px-10 sm:pt-20">{children}</main>
        <PixelHorizon />
        <footer className="mx-auto flex w-full max-w-6xl flex-wrap justify-between gap-3 px-5 py-7 text-sm sm:px-10">
          <span>Shem Ramirez · {contact.location}</span>
          <a href={`mailto:${contact.email}`}>{contact.email} ↗</a>
        </footer>
      </body>
    </html>
  );
}
