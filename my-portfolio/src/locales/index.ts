import en from "./en.json";
import ja from "./ja.json";

export type Locale = "en" | "ja";
export const dictionaries: Record<Locale, typeof en> = { en, ja };

export function pageUrl(locale: Locale, path = "") {
  return (locale === "ja" ? "/ja" : "") + path || "/";
}
