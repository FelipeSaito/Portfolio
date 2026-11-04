// Idiomas do site e helpers para montar os endereços de cada um.
//
// Português fica na raiz:  /            /projetos/<slug>
// Inglês fica em /en:      /en          /en/projects/<slug>

export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";

/** Valor do atributo lang do <html>. */
export const htmlLang: Record<Locale, string> = {
  pt: "pt-BR",
  en: "en",
};

/** Locale usado nas prévias de link (Open Graph). */
export const ogLocale: Record<Locale, string> = {
  pt: "pt_BR",
  en: "en_US",
};

const prefix: Record<Locale, string> = {
  pt: "",
  en: "/en",
};

const projectsSegment: Record<Locale, string> = {
  pt: "projetos",
  en: "projects",
};

/** Página inicial do idioma, opcionalmente com uma âncora: homePath("en", "projects") → "/en#projects". */
export function homePath(locale: Locale, hash?: string): string {
  const base = prefix[locale] || "/";
  return hash ? `${base}#${hash}` : base;
}

/** Página de estudo de caso: projectPath("en", "festeja-aki") → "/en/projects/festeja-aki". */
export function projectPath(locale: Locale, slug: string): string {
  return `${prefix[locale]}/${projectsSegment[locale]}/${slug}`;
}

/** Descobre o idioma a partir do endereço atual. */
export function localeFromPath(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "pt";
}

/** Endereço equivalente da página atual no outro idioma (usado pelo seletor PT/EN). */
export function switchLocalePath(pathname: string, target: Locale): string {
  const current = localeFromPath(pathname);
  let rest = current === "en" ? pathname.slice(3) || "/" : pathname;

  const fromSegment = `/${projectsSegment[current]}/`;
  if (rest.startsWith(fromSegment)) {
    rest = `/${projectsSegment[target]}/${rest.slice(fromSegment.length)}`;
  }

  if (target === "en") return rest === "/" ? "/en" : `/en${rest}`;
  return rest;
}
