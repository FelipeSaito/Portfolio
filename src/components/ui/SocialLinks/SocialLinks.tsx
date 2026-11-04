import { Icon } from "@/components/ui/Icon/Icon";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { SocialLink } from "@/types";
import styles from "./SocialLinks.module.scss";

interface SocialLinksProps {
  links: SocialLink[];
  locale: Locale;
}

export function SocialLinks({ links, locale }: SocialLinksProps) {
  const dict = getDictionary(locale);

  return (
    <ul className={styles.social}>
      {links.map((link) => (
        <li key={link.icon}>
          <a
            className={styles.social__link}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label} ${dict.social.opensNewTab}`}
          >
            <Icon name={link.icon} size={18} />
          </a>
        </li>
      ))}
    </ul>
  );
}
