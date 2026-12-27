import { PixelHeading } from "@/components/PixelHeading";
import { dictionaries, type Locale } from "@/locales";
import ProjectIcon from "@/components/ProjectIcon";
import ProjectScreenshot from "@/components/ProjectScreenshot";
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
      <ProjectNavigation labels={copy.projects.filters} />
      {projects.map((project) => (
        <article key={project.id} id={project.id} data-category={project.category} aria-labelledby={`${project.id}-heading`}
          className={`${styles.project} grid scroll-mt-5 gap-6 border-t border-line py-10 md:grid-cols-[2fr_3fr] md:gap-12`}>
          <div>
            <div className="flex flex-wrap items-center gap-4">
              <ProjectIcon project={{ id: project.id, name: project.name, icon: project.icon, storeId: project.storeId }} labels={copy.icon} compact />
              <div>
                <p className="font-mono text-xs text-muted">{project.dates}</p>
                <h2 id={`${project.id}-heading`} className="mt-1 text-2xl font-semibold tracking-tight">
                  {project.name}
                </h2>
                {project.subtitle && <p lang="ja" className="mt-1 text-sm">{project.subtitle}</p>}
              </div>
            </div>
            {project.screenshots && (
              <figure className="mt-5 max-w-sm">
                <div className="grid grid-cols-2 gap-3 rounded-md bg-panel p-4">
                  {project.screenshots.map((shot) => (
                    <ProjectScreenshot key={shot.url} {...shot} labels={copy.screenshot} />
                  ))}
                </div>
                <figcaption className="mt-2 text-xs leading-relaxed text-muted">
                  {copy.projects.caption}
                </figcaption>
              </figure>
            )}
          </div>
          <div>
            <p className="leading-relaxed text-muted">{project.description}</p>
            <ul aria-label={copy.projects.technologies} className="mt-5 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <li key={tool} className="rounded-sm bg-panel px-3 py-1 text-sm">{tool}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
              {project.storeId && (
                <a href={`https://apps.apple.com/jp/app/id${project.storeId}`}>{copy.projects.appStore} ↗</a>
              )}
              {project.playId && (
                <a href={`https://play.google.com/store/apps/details?id=${project.playId}&hl=ja`}>{copy.projects.googlePlay} ↗</a>
              )}
              {project.website && <a href={project.website.url}>{project.website.label} ↗</a>}
              {project.availability && (
                <span className="text-muted">{project.availability}</span>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
