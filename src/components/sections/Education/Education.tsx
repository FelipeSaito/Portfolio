import { SectionHeading } from "@/components/ui/SectionHeading/SectionHeading";
import { getEducation } from "@/data";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import styles from "./Education.module.scss";

interface EducationProps {
  locale: Locale;
}

export function Education({ locale }: EducationProps) {
  const dict = getDictionary(locale);
  const education = getEducation(locale);

  return (
    <section id={dict.ids.education} className={styles.education} aria-labelledby="education-title">
      <SectionHeading id="education-title" eyebrow={dict.education.eyebrow} title={dict.education.title} />

      <div className={styles.education__grid}>
        {education.map((item) => (
          <article key={item.id} className={styles.education__card}>
            <div className={styles.education__top}>
              <span className={`${styles.education__status} ${styles[`education__status--${item.status}`]}`}>
                {dict.education.status[item.status]}
              </span>
              <span className={styles.education__period}>{item.period}</span>
            </div>
            <h3 className={styles.education__course}>{item.course}</h3>
            <p className={styles.education__institution}>{item.institution}</p>
            <p className={styles.education__description}>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
