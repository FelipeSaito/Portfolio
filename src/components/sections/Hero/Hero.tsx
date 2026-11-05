import Image from "next/image";
import Link from "next/link";
import profilePhoto from "@/assets/images/felipe.jpg";
import { Icon } from "@/components/ui/Icon/Icon";
import { ShortcutHint } from "@/components/ui/ShortcutHint/ShortcutHint";
import { TypingText } from "@/components/ui/TypingText/TypingText";
import { getSite, profile } from "@/data";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import styles from "./Hero.module.scss";

interface HeroProps {
  locale: Locale;
}

export function Hero({ locale }: HeroProps) {
  const dict = getDictionary(locale);
  const site = getSite(locale);

  return (
    <section id={dict.ids.home} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.hero__content}>
        <p className={styles.hero__badge}>{dict.hero.badge}</p>

        <h1 id="hero-title" className={styles.hero__title}>
          {dict.hero.greeting}
          <br />
          {profile.firstName} <span className={styles.hero__accent}>{profile.lastName}</span>
        </h1>

        <TypingText prefix={dict.hero.typingPrefix} words={site.roles} conjunction={dict.hero.and} />

        <p className={styles.hero__bio}>{site.bio}</p>

        <div className={styles.hero__actions}>
          <Link href={`#${dict.ids.contact}`} className={styles.hero__primary}>
            {dict.hero.contactCta}
          </Link>
          <Link href={`#${dict.ids.projects}`} className={styles.hero__secondary}>
            {dict.hero.projectsCta}
            <Icon name="arrow-right" size={28} strokeWidth={1.6} />
          </Link>
        </div>

        <ShortcutHint locale={locale} />
      </div>

      <div className={styles.hero__visual}>
        <div className={styles.hero__frame}>
          <span className={styles.hero__orbit} aria-hidden="true" />
          <span className={`${styles.hero__planet} ${styles["hero__planet--violet"]}`} aria-hidden="true" />
          <span className={`${styles.hero__planet} ${styles["hero__planet--accent"]}`} aria-hidden="true" />
          <div className={styles.hero__ring}>
            <Image
              src={profilePhoto}
              alt={dict.hero.photoAlt(profile.name)}
              className={styles.hero__photo}
              sizes="(min-width: 900px) 460px, 86vw"
              placeholder="blur"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}