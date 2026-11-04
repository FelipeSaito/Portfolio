import type { Metadata, Viewport } from "next";
import { getProject, getSite, profile } from "@/data";
import { homePath, htmlLang, ogLocale, projectPath, type Locale } from "./config";
import { getDictionary } from "./dictionaries";

// Metadados (título, descrição, prévia de link e versões em outros idiomas)
// usados pelos layouts e pelas páginas de projeto.

export const siteViewport: Viewport = {
  themeColor: "#07080c",
};

/** Avisa os buscadores que a página existe nos dois idiomas (hreflang). */
function alternates(path: (locale: Locale) => string, locale: Locale): Metadata["alternates"] {
  return {
    canonical: path(locale),
    languages: {
      [htmlLang.pt]: path("pt"),
      [htmlLang.en]: path("en"),
      "x-default": path("pt"),
    },
  };
}

export function getLayoutMetadata(locale: Locale): Metadata {
  const site = getSite(locale);
  const dict = getDictionary(locale);
  const title = `${profile.name} | ${dict.meta.titleSuffix}`;

  return {
    metadataBase: new URL(profile.url),
    title: { default: title, template: `%s | ${profile.name}` },
    description: site.description,
    authors: [{ name: profile.name }],
    alternates: alternates((l) => homePath(l), locale),
    openGraph: {
      type: "website",
      locale: ogLocale[locale],
      url: homePath(locale),
      siteName: profile.name,
      title,
      description: site.description,
    },
  };
}

export function getProjectMetadata(locale: Locale, slug: string): Metadata {
  const project = getProject(locale, slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    alternates: alternates((l) => projectPath(l, slug), locale),
    openGraph: project.image
      ? { images: [{ url: project.image.src, alt: project.image.alt }] }
      : undefined,
  };
}
