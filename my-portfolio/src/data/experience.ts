import { dictionaries, type Locale } from "@/locales";

export function getExperience(locale: Locale) {
  const copy = dictionaries[locale];
  return [
    {
      company: "Alliance Software, Inc.",
      ...copy.experience.alliance,
    },
    {
      company: "Mobile Internet Technology Co., Ltd.",
      ...copy.experience.mobileInternet,
    },
  ];
}
