import { getSkills } from "@/data/skills";
import { dictionaries, type Locale } from "@/locales";
import { PixelHeading } from "./PixelHeading";

const ICONS: Record<string, string> = {
  ios: "M6 2h12v20H6z M10 5h4 M11 19h2",
  frontend: "M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18",
  backend: "M2 3h20v7H2zM2 14h20v7H2zM6 6.5h1m-1 11h1",
  architecture: "M8 2h8v6H8zM2 16h7v6H2zM15 16h7v6h-7zM12 8v4M5 16v-4h14v4",
  storage: "M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0",
  tools: "M2 6h20v15H2zM8 6V3h8v3M2 12h20M12 11v3",
  testing: "M5 3h14v18H5zM9 12l2 2 5-6",
  cloud: "M6 19a5 5 0 0 1-1-10 7 7 0 0 1 14 1 4.6 4.6 0 0 1-1 9Z",
};

export function TechnicalSkills({ locale }: { locale: Locale }) {
  return (
    <section className="mt-16 border-t border-line pt-10">
      <PixelHeading title={dictionaries[locale].skills.title} variant="section" />
      <dl className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        {getSkills(locale).map(({ icon, category, details }) => (
          <div key={icon}>
            <dt className="flex items-start gap-2 font-semibold">
              <svg className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true"
                viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none">
                <path d={ICONS[icon]} />
              </svg>
              {category}
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted">{details}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
