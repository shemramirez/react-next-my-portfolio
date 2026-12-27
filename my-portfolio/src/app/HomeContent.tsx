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
      <section className="grid items-center gap-5 sm:gap-10 md:grid-cols-[1.4fr_1fr]">
        <div className="max-sm:contents">
          <p className="flex max-sm:justify-center items-center gap-2 font-mono text-sm">
            <span className="size-2 bg-[#dd552c]" />
            {copy.home.title}
          </p>
          <h1 className="max-sm:-mt-4 max-sm:text-center max-sm:text-[clamp(2rem,12vw,4rem)] sm:mt-4 text-[clamp(2.5rem,6.7vw,5.5rem)] leading-tight font-semibold tracking-[-0.065em]">
            Shem Ramirez<span aria-hidden="true" className="ml-1 inline-block size-[0.12em] bg-[#df592d]" />
          </h1>
          <p className="max-sm:order-3 sm:mt-4 max-w-lg sm:text-lg leading-relaxed text-muted">
            {copy.home.intro}
          </p>
          <div className="max-sm:order-4 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-6 text-sm font-medium">
            <Link href={pageUrl(locale, "/projects")} className="pixel-link max-sm:grow max-sm:text-center">
              {copy.home.viewProjects} →
            </Link>
            <Link className="max-sm:rounded-sm max-sm:border-2 max-sm:border-line max-sm:px-3 max-sm:py-3" href={pageUrl(locale, "/about")}>{copy.about.title}</Link>
          </div>
        </div>
        <div className="mx-auto w-full max-w-sm max-sm:order-2 max-sm:max-w-[min(100%,38svh,24rem)]">
          <Landscape labels={copy.home} />
        </div>
      </section>
      <section className="mt-12 sm:mt-20">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-3 sm:mb-6">
          <PixelHeading title={copy.navigation.projects} variant="section" />
          <Link className="inline-flex min-h-11 items-center text-sm font-semibold" href={pageUrl(locale, "/projects")}>{copy.home.all} →</Link>
        </div>
        <div className="grid gap-7 md:grid-cols-3 md:gap-5 lg:gap-6">
          {projects.slice(0, 3).map((project) => (
            <article key={project.id} className="project-preview relative">
              <ProjectCover id={project.id} />
              <div className="mt-3 flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg leading-snug font-semibold tracking-tight">
                    <Link className="block after:absolute after:inset-0 after:rounded-lg" href={pageUrl(locale, `/projects/${project.id}`)}>
                      {project.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {project.tools.join(" · ")}
                  </p>
                </div>
                <div className="relative order-first flex shrink-0 [&>*]:size-14">
                  <ProjectIcon project={{ id: project.id, name: project.name, icon: project.icon, storeId: project.storeId }} labels={copy.icon} compact />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <TechnicalSkills locale={locale} />
    </div>
  );
}
