import Link from "next/link";
import { notFound } from "next/navigation";

import ProjectIcon from "@/components/ProjectIcon";
import ProjectScreenshot from "@/components/ProjectScreenshot";
import { getProjects } from "@/data/projects";
import { dictionaries, pageUrl, type Locale } from "@/locales";

export interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export function projectParams() {
  return getProjects("en").map(({ id }) => ({ id }));
}

function findProject(locale: Locale, id: string) {
  return getProjects(locale).find((project) => project.id === id) ?? notFound();
}

export function projectMetadata(locale: Locale, id: string) {
  const project = findProject(locale, id);
  return { title: project.name, description: project.description };
}

export function ProjectDetail({ locale, id }: { locale: Locale; id: string }) {
  const copy = dictionaries[locale];
  const project = findProject(locale, id);
  return (
    <article lang={locale}>
      <Link href={pageUrl(locale, `/projects#${id}`)} className="font-mono text-sm font-bold text-accent">
        ← {copy.home.all}
      </Link>
      <div className="mt-8 grid gap-8 md:grid-cols-[2fr_3fr] md:gap-12">
        <div>
          <ProjectIcon project={project} labels={copy.icon} />
          <p className="mt-5 font-mono text-sm text-muted">{project.dates}</p>
          <h1 className="mt-2 text-4xl sm:text-5xl">{project.name}</h1>
          {project.subtitle && <p lang="ja" className="mt-2">{project.subtitle}</p>}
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
          <p className="text-lg leading-relaxed text-muted">{project.description}</p>
          {project.notice && (
            <p className="mt-3 text-sm"><strong>{project.notice}</strong></p>
          )}
          <ul aria-label={copy.projects.technologies} className="mt-5 flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <li key={tool} className="rounded-sm bg-panel px-3 py-1 text-sm">{tool}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium [&_a]:underline underline-offset-4">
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
      </div>
    </article>
  );
}
