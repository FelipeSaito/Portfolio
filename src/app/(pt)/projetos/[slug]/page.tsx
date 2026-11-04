import type { Metadata } from "next";
import { getProjectStaticParams, ProjectPage } from "@/components/pages/ProjectPage/ProjectPage";
import { getProjectMetadata } from "@/i18n/metadata";

// Gera uma página estática para cada projeto em src/data/pt/projects.ts
export function generateStaticParams() {
  return getProjectStaticParams("pt");
}

export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return getProjectMetadata("pt", slug);
}

export default async function Page({ params }: PageProps<"/projetos/[slug]">) {
  const { slug } = await params;
  return <ProjectPage locale="pt" slug={slug} />;
}
