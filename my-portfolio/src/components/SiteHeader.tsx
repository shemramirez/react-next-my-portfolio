"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { NightSwitch, PixelBrand } from "./PixelBrand";
import type { dictionaries } from "@/locales";

const PAGES = [
  { path: "", key: "home" },
  { path: "/about", key: "about" },
  { path: "/projects", key: "projects" },
] as const;

type NavigationLabels = typeof dictionaries.en.navigation;

export function SiteHeader({ en, ja }: { en: NavigationLabels; ja: NavigationLabels }) {
  const pathname = usePathname();
  const isJapanese = pathname === "/ja" || pathname.startsWith("/ja/");
  const locale = isJapanese ? "ja" : "en";
  const prefix = isJapanese ? "/ja" : "";
  const path = pathname.slice(prefix.length).replace(/\/$/, "");
  const labels = isJapanese ? ja : en;

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <header lang={locale} className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-y-5 px-5 py-5 sm:px-10">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:rounded-md focus:bg-panel focus:p-3">
        {labels.skip}
      </a>
      <Link href={prefix || "/"} aria-label={labels.homeLabel}><PixelBrand /></Link>
      <nav className="order-last flex w-full justify-between gap-1 sm:order-none sm:ml-auto sm:mr-10 sm:w-auto sm:gap-2">
        {PAGES.map((page) => (
          <Link className="choice" key={page.key} href={prefix + page.path || "/"} aria-current={page.path === path ? "page" : path.startsWith(page.path + "/") && page.path ? "location" : undefined}>
            {labels[page.key]}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <Link
          href={isJapanese ? path || "/" : `/ja${path}`}
          hrefLang={isJapanese ? "en" : "ja"}
          aria-label={labels.language}
          title={labels.language}
          className="grid size-10 place-items-center rounded-lg border border-line bg-panel text-sm font-bold"
        >
          {isJapanese ? "EN" : "JP"}
        </Link>
        <NightSwitch label={labels.nightMode} />
      </div>
    </header>
  );
}
