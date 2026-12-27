import { dictionaries, type Locale } from "@/locales";

export function getExperience(locale: Locale) {
  const copy = dictionaries[locale];
  return [
    {
      company: "Alliance Software, Inc.",
      location: "14th Floor, Buildcomm Center, Sumilon Road, Cebu Business Park, Cebu City 6000, Philippines",
      ...copy.experience.alliance,
    },
    {
      company: "Mobile Internet Technology Co., Ltd.",
      location: "Kioicho, Chiyoda-ku, Tokyo, Japan",
      ...copy.experience.mobileInternet,
    },
  ];
}
