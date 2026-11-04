import { getSite, profile } from "@/data";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import styles from "./Contact.module.scss";

interface ContactProps {
  locale: Locale;
}

export function Contact({ locale }: ContactProps) {
  const dict = getDictionary(locale);
  const site = getSite(locale);

  return (
    <section id={dict.ids.contact} className={styles.contact} aria-labelledby="contact-title">
      <div className={styles.contact__box}>
        <div className={styles.contact__text}>
          <h2 id="contact-title" className={styles.contact__title}>
            {dict.contact.titleStart} <span className={styles.contact__accent}>{dict.contact.titleAccent}</span>
            {dict.contact.titleEnd}
          </h2>
          <p className={styles.contact__lead}>{dict.contact.lead}</p>
        </div>

        <div className={styles.contact__actions}>
          <a href={`mailto:${profile.email}`} className={styles.contact__email}>
            {profile.email}
          </a>
          <a href={site.resumeUrl} className={styles.contact__resume} download>
            {dict.contact.resume} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
