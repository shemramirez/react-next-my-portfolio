import en from "@/locales/en.json";
import ProjectIcon from "@/components/ProjectIcon";
import ProjectScreenshot from "@/components/ProjectScreenshot";
import { projects } from "@/data/projects";

export const metadata = { title: en.navigation.projects };

export default function Projects() {
  return (
    <>
      <h1>{en.navigation.projects}</h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
        {en.projects.intro}
      </p>
      <nav aria-label={en.projects.jump} className="my-9 flex flex-wrap gap-2">
        {projects.map(({ id, name }) => (
          <a key={id} href={`#${id}`} className="rounded-full border border-teal-900/25 px-4 py-2 text-sm hover:bg-[#e2eae1]">
            {name}
          </a>
        ))}
      </nav>
      {projects.map((project) => (
        <article key={project.id} id={project.id} aria-labelledby={`${project.id}-heading`}
          className="grid scroll-mt-5 gap-6 border-t border-black/15 py-10 md:grid-cols-[2fr_3fr] md:gap-12">
          <div>
            <div className="flex flex-wrap items-center gap-4">
              <ProjectIcon project={project} labels={en.icon} compact />
              <div>
                <p className="font-mono text-xs text-slate-600">{project.dates}</p>
                <h2 id={`${project.id}-heading`} className="mt-1 text-2xl font-semibold tracking-tight">
                  {project.name}
                </h2>
                {project.subtitle && <p lang="ja" className="mt-1 text-sm">{project.subtitle}</p>}
              </div>
            </div>
            {project.screenshots && (
              <figure className="mt-5 max-w-sm">
                <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#e2eae1] p-4">
                  {project.screenshots.map((shot) => (
                    <ProjectScreenshot key={shot.url} {...shot} labels={en.screenshot} />
                  ))}
                </div>
                <figcaption className="mt-2 text-xs leading-relaxed text-slate-600">
                  {en.projects.caption}
                </figcaption>
              </figure>
            )}
          </div>
          <div>
            <p className="leading-relaxed text-slate-600">{project.description}</p>
            <ul aria-label={en.projects.technologies} className="mt-5 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <li key={tool} className="rounded-full bg-[#e2eae1] px-3 py-1 text-sm">{tool}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
              {project.storeId && (
                <a href={`https://apps.apple.com/jp/app/id${project.storeId}`}>{en.projects.appStore} ↗</a>
              )}
              {project.playId && (
                <a href={`https://play.google.com/store/apps/details?id=${project.playId}&hl=ja`}>{en.projects.googlePlay} ↗</a>
              )}
              {project.website && <a href={project.website.url}>{project.website.label} ↗</a>}
              {!project.storeId && !project.playId && (
                <span className="text-slate-600">{project.availability ?? en.projects.noLinks}</span>
              )}
            </div>
          </div>
        </article>
      ))}
    </>
  );
}
