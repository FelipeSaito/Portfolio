import { Icon } from "@/components/ui/Icon/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading/SectionHeading";
import { getTestimonials } from "@/data";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import styles from "./Testimonials.module.scss";

interface TestimonialsProps {
  locale: Locale;
}

/** Só renderiza quando existir pelo menos um depoimento em src/data/<idioma>/testimonials.ts. */
export function Testimonials({ locale }: TestimonialsProps) {
  const dict = getDictionary(locale);
  const testimonials = getTestimonials(locale);
  if (testimonials.length === 0) return null;

  return (
    <section
      id={dict.ids.testimonials}
      className={styles.testimonials}
      aria-labelledby="testimonials-title"
    >
      <SectionHeading
        id="testimonials-title"
        eyebrow={dict.testimonials.eyebrow}
        title={dict.testimonials.title}
      />

      <div className={styles.testimonials__grid}>
        {testimonials.map((item) => (
          <figure key={item.id} className={styles.testimonials__card}>
            <Icon name="quote" size={32} strokeWidth={1.6} className={styles.testimonials__icon} />
            <blockquote className={styles.testimonials__quote}>{item.quote}</blockquote>
            <figcaption className={styles.testimonials__author}>
              <span className={styles.testimonials__name}>{item.author}</span>
              <span className={styles.testimonials__role}>{item.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
