import en from "@/locales/en.json";
import Link from "next/link";
import TechnicalSkills from "@/components/TechnicalSkills";
import { contact } from "@/data/contact";
import { experience } from "@/data/experience";

export const metadata = { title: en.navigation.about };

export default function About() {
  const [hobbiesStart, hobbiesEnd] = en.about.hobbies.split("{game}");

  return (
    <article>
      <h1>{en.about.title}</h1>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[2fr_1fr] lg:gap-16">
        <div className="max-w-2xl space-y-4 leading-relaxed text-slate-600">
          <p className="text-xl leading-relaxed text-[#123c34]">
            {en.about.greeting}<strong>Shem Ramirez</strong>
            {en.about.workplace}<strong>Alliance Software, Inc.</strong>
            {en.about.basedIn}
          </p>
          {en.about.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <section className="rounded-2xl bg-[#e2eae1] p-6">
          <h2 className="text-xl font-semibold">{en.about.contact}</h2>
          <address className="mt-4 flex flex-col items-start gap-3 not-italic wrap-anywhere">
            <span>{contact.region}</span>
            <a className="underline underline-offset-4" href={`mailto:${contact.email}`}>{contact.email}</a>
            <a className="underline underline-offset-4" href={`https://${contact.github}`}>{contact.github} ↗</a>
          </address>
        </section>
      </div>

      <section className="mt-12 border-t border-black/15 pt-8">
        <h2 className="section-title">{en.about.experience}</h2>
        {experience.map((job) => (
          <section key={job.company} className="mt-8 grid gap-5 border-black/10 pt-0 md:grid-cols-[1fr_2fr] md:gap-10 [&+section]:border-t [&+section]:pt-8">
            <header>
              <p className="font-mono text-sm text-teal-800">{job.dates}</p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight">{job.role}</h3>
              <p className="mt-3 font-medium">{job.company}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{job.location}</p>
            </header>
            <div className="max-w-2xl leading-relaxed">
              <p>{job.summary}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600 marker:text-[#dd552c]">
                {job.responsibilities.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
          </section>
        ))}
      </section>

      <TechnicalSkills />
      <section className="mt-12 border-t border-black/15 pt-8">
        <h2 className="section-title">{en.about.outside}</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">
          {hobbiesStart}<em>Magic: The Gathering</em>{hobbiesEnd}
        </p>
      </section>
      <Link className="mt-8 inline-block rounded-full bg-[#123c34] px-5 py-3 font-medium text-white hover:bg-teal-800" href="/projects">
        {en.about.explore} →
      </Link>
    </article>
  );
}
