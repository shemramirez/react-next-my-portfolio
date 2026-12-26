import en from "@/locales/en.json";
import Link from "next/link";
import Landscape from "@/components/Landscape";
import ProjectIcon from "@/components/ProjectIcon";
import TechnicalSkills from "@/components/TechnicalSkills";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <section className="grid items-center gap-10 md:grid-cols-[1.6fr_1fr]">
        <div>
          <p className="flex items-center gap-2 font-mono text-sm">
            <span className="size-2 rounded-full bg-[#dd552c]" />
            {en.home.title}
          </p>
          <h1 className="mt-5 lg:text-[5.5rem]">Shem Ramirez</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-600">
            {en.home.intro}
          </p>
          <div className="mt-8 flex items-center gap-6 text-sm font-medium">
            <Link href="/projects" className="rounded-full bg-[#123c34] px-5 py-3 text-white hover:bg-teal-800">
              {en.home.viewProjects} →
            </Link>
            <Link href="/about">{en.about.title}</Link>
          </div>
        </div>
        <div className="mx-auto w-56 md:w-full"><Landscape /></div>
      </section>
      <section className="mt-16 sm:mt-24">
        <h2 className="mb-5 text-2xl font-semibold tracking-tight">{en.navigation.projects}</h2>
        {projects.slice(0, 3).map((project) => (
          <div key={project.id} className="flex flex-wrap items-center gap-4 border-t border-black/15 py-5">
            <ProjectIcon project={project} labels={en.icon} compact />
            <Link href={`/projects#${project.id}`}
              className="grid min-w-[min(100%,16rem)] flex-1 grid-cols-[1fr_auto] items-center gap-2 sm:grid-cols-[1fr_1fr_auto]">
              <span className="text-lg font-medium">{project.name}</span>
              <span className="row-start-2 text-sm text-slate-600 sm:row-start-auto">{project.tools.join(" · ")}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        ))}
      </section>
      <TechnicalSkills />
    </>
  );
}
