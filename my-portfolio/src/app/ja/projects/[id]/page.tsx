import {
  ProjectDetail,
  projectMetadata,
  projectParams,
  type ProjectPageProps,
} from "@/app/projects/[id]/ProjectDetail";

export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: ProjectPageProps) {
  return projectMetadata("ja", (await params).id);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  return <ProjectDetail locale="ja" id={(await params).id} />;
}
