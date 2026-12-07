import type { Metadata } from "next";
import { getProjectStaticParams, ProjectPage } from "@/components/pages/ProjectPage/ProjectPage";
import { getProjectMetadata } from "@/i18n/metadata";
import { Suspense } from "react";

// Gera uma página estática para cada projeto em src/data/pt/projects.ts
export function generateStaticParams() {
  return getProjectStaticParams("pt");
}

export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return getProjectMetadata("pt", slug);
}

export default function Page({ params }: PageProps<"/projetos/[slug]">) {
  return (
    <Suspense fallback={<p>Carregando projeto…</p>}>
      <ProjetoDetalhes params={params} />
    </Suspense>
  );
}

async function ProjetoDetalhes({
  params,
}: Pick<PageProps<"/projetos/[slug]">, "params">) {
  const { slug } = await params;
  return <ProjectPage locale="pt" slug={slug} />;
}
