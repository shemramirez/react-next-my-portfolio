import { dictionaries, pageUrl, type Locale } from "@/locales";
import Link from "next/link";
import { Landscape } from "@/components/Landscape";
import { PixelHeading } from "@/components/PixelHeading";
import { ProjectCover } from "@/components/ProjectCover";
import ProjectIcon from "@/components/ProjectIcon";
import { TechnicalSkills } from "@/components/TechnicalSkills";
import { getProjects } from "@/data/projects";

export function HomeContent({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale];
  const projects = getProjects(locale);
  return (
    <div lang={locale}>
      <section className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="flex items-center gap-2 font-mono text-sm">
            <span className="size-2 bg-[#dd552c]" />
            {copy.home.title}
          </p>
          <h1 className="mt-4 text-[clamp(2.5rem,6.7vw,5.5rem)] leading-tight font-semibold tracking-[-0.065em]">
            Shem Ramirez<span aria-hidden="true" className="ml-1 inline-block size-[0.12em] bg-[#df592d]" />
          </h1>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">
            {copy.home.intro}
          </p>
          <div className="mt-8 flex items-center gap-6 text-sm font-medium">
            <Link href={pageUrl(locale, "/projects")} className="pixel-link">
              {copy.home.viewProjects} →
            </Link>
            <Link href={pageUrl(locale, "/about")}>{copy.about.title}</Link>
          </div>
        </div>
        <div className="mx-auto w-full max-w-sm">
          <Landscape labels={copy.home} />
        </div>
      </section>
      <section className="mt-16 sm:mt-20">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <PixelHeading title={copy.navigation.projects} variant="section" />
          <Link className="text-sm font-semibold" href={pageUrl(locale, "/projects")}>{copy.home.all} →</Link>
        </div>
        <div className="grid gap-8 md:grid-cols-3 md:gap-6">
          {projects.slice(0, 3).map((project) => (
            <article key={project.id} className="relative">
              <Link href={pageUrl(locale, `/projects#${project.id}`)}
                className="project-preview block">
                <ProjectCover id={project.id} />
                <h3 className="mt-4 pr-18 text-lg font-semibold tracking-tight">
                  {project.name}
                </h3>
                <p className="mt-1 pr-18 text-sm leading-relaxed text-muted">{project.tools.join(" · ")}</p>
              </Link>
              <div className="absolute right-0 bottom-0">
                <ProjectIcon project={{ id: project.id, name: project.name, icon: project.icon, storeId: project.storeId }} labels={copy.icon} compact />
              </div>
            </article>
          ))}
        </div>
      </section>
      <TechnicalSkills locale={locale} />
    </div>
  );
}
