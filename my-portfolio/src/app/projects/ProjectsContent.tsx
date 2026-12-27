import Link from "next/link";

import { PixelHeading } from "@/components/PixelHeading";
import { dictionaries, pageUrl, type Locale } from "@/locales";
import ProjectIcon from "@/components/ProjectIcon";
import { getProjects } from "@/data/projects";

import { ProjectNavigation } from "./ProjectNavigation";
import styles from "./projects.module.css";

export function ProjectsContent({ locale }: { locale: Locale }) {
  const copy = dictionaries[locale];
  const projects = getProjects(locale);
  return (
    <div lang={locale}>
      <PixelHeading title={copy.navigation.projects} />
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        {copy.projects.intro}
      </p>
      <div className="grid gap-5 md:grid-cols-2">
        <ProjectNavigation labels={copy.projects.filters} />
        {projects.map((project) => (
          <article
            key={project.id}
            id={project.id}
            data-category={project.category}
            className={`${styles.project} relative flex scroll-mt-5 flex-col rounded-lg border border-line bg-panel/50 p-5 sm:p-7`}
          >
            <div className="flex items-start justify-between gap-4">
              <ProjectIcon project={project} labels={copy.icon} compact />
              <p className="text-right font-mono text-xs text-muted">{project.dates}</p>
            </div>
            <h2 className="mt-5 text-2xl font-semibold tracking-tight">
              <Link href={pageUrl(locale, `/projects/${project.id}`)} className="hover:underline">
                {project.name}
              </Link>
            </h2>
            <p className="mt-3 leading-relaxed text-muted">{project.description}</p>
            {project.notice && (
              <p className="mt-3 text-sm"><strong>{project.notice}</strong></p>
            )}
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6 text-sm">
              <span className="text-muted">{project.tools.join(" · ")}</span>
              <Link
                href={pageUrl(locale, `/projects/${project.id}`)}
                aria-label={`${copy.projects.details} — ${project.name}`}
                className="py-2 font-semibold text-accent hover:underline"
              >
                {copy.projects.details} →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
