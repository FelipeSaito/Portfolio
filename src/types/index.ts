export type IconName =
  | "linkedin"
  | "github"
  | "instagram"
  | "arrow-right"
  | "arrow-left"
  | "external"
  | "quote"
  | "mail"
  | "search"
  | "copy"
  | "download"
  | "file"
  | "rocket";

export interface SocialLink {
  label: string;
  href: string;
  icon: Extract<IconName, "linkedin" | "github" | "instagram">;
}

export interface NavItem {
  label: string;
  href: string;
}

/** Dados pessoais que não mudam com o idioma (src/data/profile.ts). */
export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  url: string;
  email: string;
  socials: SocialLink[];
}

/** Textos do site que mudam com o idioma (src/data/<idioma>/site.ts). */
export interface SiteText {
  description: string;
  /** Frases do texto digitando no topo. */
  roles: string[];
  bio: string;
  /** Currículo em PDF dentro de /public (pode ter uma versão por idioma). */
  resumeUrl: string;
}

export type ProjectPlatform = "web" | "mobile";

/** "em-evolucao" mostra um selo no card e na página do projeto. */
export type ProjectStatus = "concluido" | "em-evolucao";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectImage {
  /** Caminho a partir de /public, ex.: "/images/projetos/meu-projeto/tela.png" */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Legenda opcional exibida abaixo da imagem no estudo de caso. */
  caption?: string;
}

/**
 * Um bloco do estudo de caso. Cada seção pode ter parágrafos, uma lista
 * de itens ou os dois (os parágrafos aparecem primeiro).
 */
export interface CaseStudySection {
  /** Usado como âncora e id do título, ex.: "contexto". Precisa ser único no projeto. */
  id: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
}

export interface Project {
  /** Igual nos dois idiomas: é o que liga a versão em português à versão em inglês. */
  slug: string;
  title: string;
  platform: ProjectPlatform;
  status: ProjectStatus;
  context: string;
  summary: string;
  stack: string[];
  /** Imagem do card e da capa do estudo de caso. */
  image?: ProjectImage;
  /** Imagens extras exibidas no estudo de caso. */
  gallery?: ProjectImage[];
  /** Deixe vazio enquanto não houver endereço público. */
  links: ProjectLink[];
  /** Aviso exibido junto aos links, ex.: serviço fora do ar. */
  notice?: string;
  sections: CaseStudySection[];
}

export type EducationStatus = "em-andamento" | "concluido";

export interface Education {
  id: string;
  course: string;
  institution: string;
  period: string;
  status: EducationStatus;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar?: string;
}
