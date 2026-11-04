import type { EducationStatus, ProjectPlatform } from "@/types";
import type { Locale } from "./config";

// Textos fixos da interface (botões, títulos de seção, avisos...).
// O conteúdo (bio, projetos, formações) fica em src/data/<idioma>/.
//
// O objeto `pt` define o formato; o `en` precisa ter exatamente as mesmas chaves.

const pt = {
  meta: {
    titleSuffix: "Front-end Engineer",
    skipLink: "Pular para o conteúdo",
  },
  /** Âncoras das seções da página inicial (aparecem na URL, ex.: /#projetos). */
  ids: {
    home: "inicio",
    projects: "projetos",
    education: "formacoes",
    testimonials: "depoimentos",
    contact: "contato",
  },
  nav: {
    label: "Principal",
    home: "Início",
    projects: "Projetos",
    education: "Formações",
    contact: "Contato",
    cta: "Vamos conversar",
  },
  language: {
    switchTo: "EN",
    switchLabel: "Read this page in English",
    switchLang: "en",
  },
  hero: {
    badge: "Bem-vindo ao meu portfólio",
    greeting: "Olá, me chamo",
    typingPrefix: "Eu sou",
    and: "e",
    contactCta: "Entre em contato",
    projectsCta: "Ver projetos",
    photoAlt: (name: string) => `Foto de ${name}`,
  },
  projects: {
    eyebrow: "// o que eu construí",
    title: "Projetos",
    platform: { web: "Web", mobile: "Mobile" } satisfies Record<ProjectPlatform, string>,
    inProgress: "Em evolução",
    inProgressLong: "Projeto em evolução",
    technologies: "Tecnologias",
    moreTechnologies: (count: number) => `e mais ${count} tecnologias`,
    caseStudy: "Estudo de caso",
    linkOf: (title: string) => `de ${title}`,
    opensNewTab: "(abre em nova aba)",
    notice: "Aviso:",
    placeholder: "[captura do projeto]",
    placeholderLong: "[captura ou vídeo do projeto]",
    back: "Voltar para projetos",
    seeOthers: "Ver outros projetos",
    onThisPage: "Nesta página",
    gallery: "Galeria",
    galleryId: "galeria",
  },
  education: {
    eyebrow: "// trajetória",
    title: "Formações",
    status: { "em-andamento": "em andamento", concluido: "concluído" } satisfies Record<EducationStatus, string>,
  },
  testimonials: {
    eyebrow: "// quem trabalhou comigo",
    title: "Depoimentos",
  },
  contact: {
    titleStart: "Vamos construir algo",
    titleAccent: "juntos",
    titleEnd: "?",
    lead: "Aberto a vagas de front-end e mobile, estágio ou projetos. Respondo rápido.",
    resume: "Baixar currículo (PDF)",
  },
  footer: {
    builtWith: "feito com Next.js · deploy na Vercel",
  },
  social: {
    opensNewTab: "(abre em nova aba)",
  },
  palette: {
    button: "Buscar",
    dialogLabel: "Paleta de comandos",
    inputLabel: "Buscar páginas, projetos e ações",
    placeholder: "Para onde você quer ir?",
    results: "Resultados",
    groups: {
      navigation: "Navegação",
      projects: "Projetos",
      actions: "Ações",
      social: "Redes",
    },
    caseStudyKeywords: "estudo de caso",
    copyEmail: "Copiar e-mail",
    copyEmailKeywords: "contato",
    copied: "E-mail copiado!",
    copyFailed: (text: string) => `Não foi possível copiar: ${text}`,
    resume: "Baixar currículo (PDF)",
    resumeKeywords: "cv curriculo resume",
    hyperspace: "Modo hiperespaço",
    hyperspaceKeywords: "easter egg konami estrelas espaco",
    empty: (query: string) => `Nada encontrado para “${query}”.`,
    hintNavigate: "navegar",
    hintOpen: "abrir",
    hintClose: "fechar",
    opensNewTab: "(abre em nova aba)",
  },
  hyperspace: {
    start: "Saltando para o hiperespaço…",
    reduced: "Modo hiperespaço ativado (animação desligada por preferência de movimento reduzido).",
  },
};

export type Dictionary = typeof pt;

const en: Dictionary = {
  meta: {
    titleSuffix: "Front-end Engineer",
    skipLink: "Skip to content",
  },
  ids: {
    home: "home",
    projects: "projects",
    education: "education",
    testimonials: "testimonials",
    contact: "contact",
  },
  nav: {
    label: "Main",
    home: "Home",
    projects: "Projects",
    education: "Education",
    contact: "Contact",
    cta: "Let's talk",
  },
  language: {
    switchTo: "PT",
    switchLabel: "Ler esta página em português",
    switchLang: "pt-BR",
  },
  hero: {
    badge: "Welcome to my portfolio",
    greeting: "Hi, my name is",
    typingPrefix: "I'm",
    and: "and",
    contactCta: "Get in touch",
    projectsCta: "See projects",
    photoAlt: (name: string) => `Photo of ${name}`,
  },
  projects: {
    eyebrow: "// what I've built",
    title: "Projects",
    platform: { web: "Web", mobile: "Mobile" },
    inProgress: "In progress",
    inProgressLong: "Ongoing project",
    technologies: "Technologies",
    moreTechnologies: (count: number) => `and ${count} more technologies`,
    caseStudy: "Case study",
    linkOf: (title: string) => `for ${title}`,
    opensNewTab: "(opens in a new tab)",
    notice: "Notice:",
    placeholder: "[project screenshot]",
    placeholderLong: "[project screenshot or video]",
    back: "Back to projects",
    seeOthers: "See other projects",
    onThisPage: "On this page",
    gallery: "Gallery",
    galleryId: "gallery",
  },
  education: {
    eyebrow: "// background",
    title: "Education",
    status: { "em-andamento": "in progress", concluido: "completed" },
  },
  testimonials: {
    eyebrow: "// people I've worked with",
    title: "Testimonials",
  },
  contact: {
    titleStart: "Let's build something",
    titleAccent: "together",
    titleEnd: "?",
    lead: "Open to front-end and mobile roles, internships and projects. I reply quickly.",
    resume: "Download résumé (PDF)",
  },
  footer: {
    builtWith: "built with Next.js · deployed on Vercel",
  },
  social: {
    opensNewTab: "(opens in a new tab)",
  },
  palette: {
    button: "Search",
    dialogLabel: "Command palette",
    inputLabel: "Search pages, projects and actions",
    placeholder: "Where do you want to go?",
    results: "Results",
    groups: {
      navigation: "Navigation",
      projects: "Projects",
      actions: "Actions",
      social: "Social",
    },
    caseStudyKeywords: "case study",
    copyEmail: "Copy email",
    copyEmailKeywords: "contact",
    copied: "Email copied!",
    copyFailed: (text: string) => `Couldn't copy: ${text}`,
    resume: "Download résumé (PDF)",
    resumeKeywords: "cv resume curriculum",
    hyperspace: "Hyperspace mode",
    hyperspaceKeywords: "easter egg konami stars space",
    empty: (query: string) => `Nothing found for “${query}”.`,
    hintNavigate: "navigate",
    hintOpen: "open",
    hintClose: "close",
    opensNewTab: "(opens in a new tab)",
  },
  hyperspace: {
    start: "Jumping to hyperspace…",
    reduced: "Hyperspace mode on (animation turned off because you prefer reduced motion).",
  },
};

const dictionaries: Record<Locale, Dictionary> = { pt, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
