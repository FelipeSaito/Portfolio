import type { Locale } from "@/i18n/config";
import type { Education, Project, SiteText, Testimonial } from "@/types";
import { education as educationEn } from "./en/education";
import { projects as projectsEn } from "./en/projects";
import { site as siteEn } from "./en/site";
import { testimonials as testimonialsEn } from "./en/testimonials";
import { education as educationPt } from "./pt/education";
import { projects as projectsPt } from "./pt/projects";
import { site as sitePt } from "./pt/site";
import { testimonials as testimonialsPt } from "./pt/testimonials";

export { profile } from "./profile";

// Ponto único de acesso ao conteúdo: os componentes pedem o conteúdo
// do idioma atual e não precisam saber em qual arquivo ele está.

const content = {
  pt: { site: sitePt, projects: projectsPt, education: educationPt, testimonials: testimonialsPt },
  en: { site: siteEn, projects: projectsEn, education: educationEn, testimonials: testimonialsEn },
} satisfies Record<
  Locale,
  { site: SiteText; projects: Project[]; education: Education[]; testimonials: Testimonial[] }
>;

export function getSite(locale: Locale): SiteText {
  return content[locale].site;
}

export function getProjects(locale: Locale): Project[] {
  return content[locale].projects;
}

export function getProject(locale: Locale, slug: string): Project | undefined {
  return content[locale].projects.find((project) => project.slug === slug);
}

export function getEducation(locale: Locale): Education[] {
  return content[locale].education;
}

export function getTestimonials(locale: Locale): Testimonial[] {
  return content[locale].testimonials;
}
