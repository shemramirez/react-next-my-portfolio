import { AboutContent } from "@/app/about/AboutContent";
import { dictionaries } from "@/locales";

const copy = dictionaries.en;

export const metadata = {
  title: copy.navigation.about,
  description: copy.metadata.description,
};

export default function About() {
  return <AboutContent locale="en" />;
}
