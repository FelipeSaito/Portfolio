import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/ui/Icon/Icon";
import { getProject, getProjects } from "@/data";
import { homePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { ProjectImage } from "@/types";
import styles from "./ProjectPage.module.scss";

/** Lista de slugs para gerar uma página estática por projeto (generateStaticParams). */
export function getProjectStaticParams(locale: Locale) {
  return getProjects(locale).map((project) => ({ slug: project.slug }));
}

function ProjectFigure({ image, priority = false }: { image: ProjectImage; priority?: boolean }) {
  // Prints de celular (mais altos que largos) ficam estreitos e centralizados
  const isPortrait = image.height > image.width;

  return (
    <figure
      className={`${styles.project__figure} ${isPortrait ? styles["project__figure--portrait"] : ""}`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={isPortrait ? "340px" : "(min-width: 980px) 920px, 100vw"}
        className={styles.project__image}
        priority={priority}
      />
      {image.caption && <figcaption className={styles.project__caption}>{image.caption}</figcaption>}
    </figure>
  );
}

interface ProjectPageProps {
  locale: Locale;
  slug: string;
}

/** Estudo de caso, usado por app/(pt)/projetos/[slug] e app/(en)/en/projects/[slug]. */
export function ProjectPage({ locale, slug }: ProjectPageProps) {
  const project = getProject(locale, slug);
  if (!project) notFound();

  const dict = getDictionary(locale);
  const t = dict.projects;
  const backHref = homePath(locale, dict.ids.projects);

  return (
    <article className={styles.project} aria-labelledby="project-title">
      <Link href={backHref} className={styles.project__back}>
        <Icon name="arrow-left" size={18} />
        {t.back}
      </Link>

      <header className={styles.project__header}>
        <p className={styles.project__context}>{project.context}</p>
        <h1 id="project-title" className={styles.project__title}>
          {project.title}
        </h1>

        {project.status === "em-evolucao" && (
          <p className={styles.project__status}>
            <span className={styles.project__dot} aria-hidden="true" />
            {t.inProgressLong}
          </p>
        )}

        <p className={styles.project__summary}>{project.summary}</p>

        <ul className={styles.project__stack} aria-label={t.technologies}>
          {project.stack.map((tech) => (
            <li key={tech} className={styles.project__tag}>
              {tech}
            </li>
          ))}
        </ul>

        {project.links.length > 0 && (
          <div className={styles.project__links}>
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.project__link}
              >
                {link.label}
                <Icon name="external" size={16} />
                <span className="sr-only">{t.opensNewTab}</span>
              </a>
            ))}
          </div>
        )}

        {project.notice && (
          <p className={styles.project__notice}>
            <span className={styles["project__notice-dot"]} aria-hidden="true" />
            <span>
              <strong>{t.notice}</strong> {project.notice}
            </span>
          </p>
        )}
      </header>

      {project.image ? (
        <ProjectFigure image={project.image} priority />
      ) : (
        <div className={styles.project__placeholder}>
          <span>{t.placeholderLong}</span>
        </div>
      )}

      {project.sections.length > 3 && (
        <nav className={styles.project__toc} aria-label={t.onThisPage}>
          <p className={styles["project__toc-title"]}>{t.onThisPage}</p>
          <ul className={styles["project__toc-list"]}>
            {project.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className={styles["project__toc-link"]}>
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {project.sections.map((section) => (
        <section key={section.id} className={styles.project__section} aria-labelledby={section.id}>
          <h2 id={section.id} className={styles.project__heading}>
            {section.title}
          </h2>

          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className={styles.project__text}>
              {paragraph}
            </p>
          ))}

          {section.items && section.items.length > 0 && (
            <ul className={styles.project__list}>
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {project.gallery && project.gallery.length > 0 && (
        <section className={styles.project__section} aria-labelledby={t.galleryId}>
          <h2 id={t.galleryId} className={styles.project__heading}>
            {t.gallery}
          </h2>
          <div className={styles.project__gallery}>
            {project.gallery.map((image) => (
              <ProjectFigure key={image.src} image={image} />
            ))}
          </div>
        </section>
      )}

      <Link href={backHref} className={styles.project__back}>
        <Icon name="arrow-left" size={18} />
        {t.seeOthers}
      </Link>
    </article>
  );
}
