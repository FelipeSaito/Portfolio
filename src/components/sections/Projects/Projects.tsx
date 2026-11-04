import { ProjectCard } from "@/components/ui/ProjectCard/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading/SectionHeading";
import { getProjects } from "@/data";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import styles from "./Projects.module.scss";

interface ProjectsProps {
  locale: Locale;
}

export function Projects({ locale }: ProjectsProps) {
  const dict = getDictionary(locale);
  const projects = getProjects(locale);

  return (
    <section id={dict.ids.projects} className={styles.projects} aria-labelledby="projects-title">
      <SectionHeading id="projects-title" eyebrow={dict.projects.eyebrow} title={dict.projects.title} />

      <div className={styles.projects__list}>
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={index}
            locale={locale}
            reversed={index % 2 === 1}
          />
        ))}
      </div>
    </section>
  );
}
