"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { NightSwitch, PixelBrand } from "./PixelBrand";
import type { dictionaries } from "@/locales";

const PAGES = [
  { path: "", key: "home", icon: "M7 1h2v2h2v2h2v2h2v2h-2v6H9v-5H7v5H3V9H1V7h2V5h2V3h2z" },
  { path: "/about", key: "about", icon: "M6 1h4v1h1v5h-1v1H6V7H5V2h1zM4 10h8v1h2v4H2v-4h2z" },
  { path: "/projects", key: "projects", icon: "M1 3h6v2h8v9H1zM3 7v5h10V7z" },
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
    <header lang={locale} className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-y-5 px-5 py-3 sm:px-10 sm:py-5">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:rounded-md focus:bg-panel focus:p-3">
        {labels.skip}
      </a>
      <Link href={prefix || "/"} aria-label={labels.homeLabel}><PixelBrand /></Link>
      <nav className="site-nav flex gap-1 sm:ml-auto sm:mr-10 sm:w-auto sm:gap-2">
        {PAGES.map((page) => (
          <Link className="choice max-sm:flex-1 max-sm:flex-col max-sm:gap-1" key={page.key} href={prefix + page.path || "/"} aria-current={page.path === path ? "page" : path.startsWith(page.path + "/") && page.path ? "location" : undefined}>
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-5 sm:hidden" fill="currentColor" shapeRendering="crispEdges">
              <path d={page.icon} fillRule="evenodd" />
            </svg>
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
          className="grid size-11 sm:size-10 place-items-center rounded-lg border border-line bg-panel text-sm font-bold"
        >
          {isJapanese ? "EN" : "JP"}
        </Link>
        <NightSwitch label={labels.nightMode} />
      </div>
    </header>
  );
}
