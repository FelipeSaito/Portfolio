import Image from "next/image";
import Link from "next/link";
import { projectPath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { Project } from "@/types";
import styles from "./ProjectCard.module.scss";

interface ProjectCardProps {
  project: Project;
  index: number;
  locale: Locale;
  /** Inverte a ordem imagem/texto no desktop (layout alternado). */
  reversed?: boolean;
}

/** Quantas tecnologias aparecem no card; o resto fica no estudo de caso. */
const MAX_TAGS = 5;

export function ProjectCard({ project, index, locale, reversed = false }: ProjectCardProps) {
  const dict = getDictionary(locale).projects;
  const number = String(index + 1).padStart(2, "0");
  const titleId = `project-${project.slug}`;
  const visibleTags = project.stack.slice(0, MAX_TAGS);
  const hiddenTags = project.stack.length - visibleTags.length;

  return (
    <article
      className={`${styles.card} ${reversed ? styles["card--reversed"] : ""}`}
      aria-labelledby={titleId}
    >
      <div className={`${styles.card__media} ${styles[`card__media--${project.platform}`]}`}>
        {project.image && project.platform === "mobile" ? (
          // Print de celular: mostra a tela inteira, sem cortar
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            sizes="220px"
            className={styles.card__phone}
          />
        ) : project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 900px) 640px, 100vw"
            className={styles.card__image}
          />
        ) : (
          <span className={styles.card__placeholder}>{dict.placeholder}</span>
        )}
      </div>

      <div className={styles.card__body}>
        <p className={styles.card__meta}>
          {number} · {dict.platform[project.platform]} · {project.context}
        </p>

        <h3 id={titleId} className={styles.card__title}>
          {project.title}
        </h3>

        {project.status === "em-evolucao" && (
          <p className={styles.card__status}>
            <span className={styles.card__dot} aria-hidden="true" />
            {dict.inProgress}
          </p>
        )}

        <p className={styles.card__summary}>{project.summary}</p>

        <ul className={styles.card__tags} aria-label={dict.technologies}>
          {visibleTags.map((tech) => (
            <li key={tech} className={styles.card__tag}>
              {tech}
            </li>
          ))}
          {hiddenTags > 0 && (
            <li className={styles.card__tag}>
              <span aria-hidden="true">+{hiddenTags}</span>
              <span className="sr-only">{dict.moreTechnologies(hiddenTags)}</span>
            </li>
          )}
        </ul>

        <div className={styles.card__links}>
          <Link href={projectPath(locale, project.slug)} className={styles["card__link--primary"]}>
            {dict.caseStudy} <span aria-hidden="true">→</span>
            <span className="sr-only">: {project.title}</span>
          </Link>
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card__link}
            >
              {link.label}
              <span className="sr-only">
                {" "}
                {dict.linkOf(project.title)} {dict.opensNewTab}
              </span>
            </a>
          ))}
        </div>

        {project.notice && (
          <p className={styles.card__notice}>
            <span className={styles["card__notice-dot"]} aria-hidden="true" />
            <span>
              <strong>{dict.notice}</strong> {project.notice}
            </span>
          </p>
        )}
      </div>
    </article>
  );
}
