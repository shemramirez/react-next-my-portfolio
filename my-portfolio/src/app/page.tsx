import { HomeContent } from "@/app/HomeContent";
import { dictionaries } from "@/locales";

const copy = dictionaries.en;

export const metadata = {
  title: { absolute: copy.metadata.default },
  description: copy.metadata.description,
};

export default function Home() {
  return <HomeContent locale="en" />;
}
