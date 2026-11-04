import type { Metadata } from "next";
import { getProjectStaticParams, ProjectPage } from "@/components/pages/ProjectPage/ProjectPage";
import { getProjectMetadata } from "@/i18n/metadata";

// Gera uma página estática para cada projeto em src/data/en/projects.ts
export function generateStaticParams() {
  return getProjectStaticParams("en");
}

export async function generateMetadata({ params }: PageProps<"/en/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return getProjectMetadata("en", slug);
}

export default async function Page({ params }: PageProps<"/en/projects/[slug]">) {
  const { slug } = await params;
  return <ProjectPage locale="en" slug={slug} />;
}
