import { dictionaries } from "@/locales";
import { contact } from "@/data/contact";
import type { Metadata } from "next";

import { SiteHeader } from "@/components/SiteHeader";
import { PixelHorizon } from "@/components/PixelHorizon";
import "./globals.css";

const { en, ja } = dictionaries;

export const metadata: Metadata = {
  title: { default: en.metadata.default, template: en.metadata.template },
  description: en.metadata.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col font-sans">
        <SiteHeader en={en.navigation} ja={ja.navigation} />
        <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-5 pt-10 pb-6 sm:px-10 sm:pt-14">{children}</main>
        <PixelHorizon />
        <footer className="mx-auto flex w-full max-w-6xl flex-wrap justify-between gap-3 px-5 py-7 text-sm sm:px-10">
          <span lang="en">Shem Ramirez · {contact.region}</span>
          <a href={`mailto:${contact.email}`}>{contact.email} ↗</a>
        </footer>
      </body>
    </html>
  );
}
