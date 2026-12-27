import { ProjectsContent } from "@/app/projects/ProjectsContent";
import { dictionaries } from "@/locales";

const copy = dictionaries.ja;

export const metadata = {
  title: copy.navigation.projects,
  description: copy.metadata.description,
};

export default function Projects() {
  return <ProjectsContent locale="ja" />;
}
