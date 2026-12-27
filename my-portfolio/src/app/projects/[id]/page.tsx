import {
  ProjectDetail,
  projectMetadata,
  projectParams,
  type ProjectPageProps,
} from "@/app/projects/[id]/ProjectDetail";

export const generateStaticParams = projectParams;

export async function generateMetadata({ params }: ProjectPageProps) {
  return projectMetadata("en", (await params).id);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  return <ProjectDetail locale="en" id={(await params).id} />;
}
