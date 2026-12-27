import { PixelHeading } from "@/components/PixelHeading";
import { dictionaries, pageUrl, type Locale } from "@/locales";
import Link from "next/link";
import { TechnicalSkills } from "@/components/TechnicalSkills";
import { contact } from "@/data/contact";
import { getExperience } from "@/data/experience";

export function AboutContent({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale];
  const experience = getExperience(locale);
  const [hobbiesStart, hobbiesEnd] = copy.about.hobbies.split("{game}");

  return (
    <article lang={locale}>
      <PixelHeading title={copy.about.title} />
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[2fr_1fr] lg:gap-16">
        <div className="max-w-2xl space-y-4 leading-relaxed text-muted">
          <p className="text-xl leading-relaxed text-ink">
            {copy.about.workplace}<strong>Alliance Software, Inc.</strong>
            {copy.about.basedIn}
          </p>
          {copy.about.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <section className="rounded-md bg-panel p-6">
          <h2 className="text-xl font-semibold">{copy.about.contact}</h2>
          <address className="mt-4 flex flex-col items-start gap-3 not-italic wrap-anywhere">
            <span>{copy.about.region}</span>
            <a className="font-medium" href={`mailto:${contact.email}`}>{contact.email}</a>
            <a className="font-medium" href={`https://${contact.github}`}>{contact.github} ↗</a>
          </address>
          <a className="pixel-link mt-5" href="/ShemRamirez_Resume.pdf" download>
            {copy.about.resume} <span aria-hidden="true">↓</span>
          </a>
        </section>
      </div>

      <section className="mt-12 border-t border-line pt-8">
        <PixelHeading title={copy.about.experience} variant="section" />
        {experience.map((job) => (
          <section key={job.company} className="timeline-entry relative grid gap-5 border-l border-line pt-10 pl-6 md:grid-cols-[1fr_2fr] md:gap-12 md:pl-10">
            <header>
              <p className="font-mono text-sm text-accent">{job.dates}</p>
              <p className="mt-1 text-sm font-semibold text-muted">{job.place}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">{job.role}</h3>
              <p className="mt-3 font-medium">{job.company}</p>
            </header>
            <div className="max-w-2xl leading-relaxed">
              <p>{job.summary}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-[#dd552c]">
                {job.responsibilities.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </section>
        ))}
      </section>

      <TechnicalSkills locale={locale} />
      <section className="mt-12 border-t border-line pt-8">
        <PixelHeading title={copy.about.outside} variant="section" />
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          {hobbiesStart}<em>Magic: The Gathering</em>{hobbiesEnd}
        </p>
      </section>
      <Link className="mt-8 pixel-link" href={pageUrl(locale, "/projects")}>
        {copy.about.explore} →
      </Link>
    </article>
  );
}
