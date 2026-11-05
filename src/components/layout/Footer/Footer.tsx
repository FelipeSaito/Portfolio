import { ShortcutsDialog } from "@/components/ui/ShortcutsDialog/ShortcutsDialog";
import { profile } from "@/data";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import styles from "./Footer.module.scss";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const dict = getDictionary(locale);
  const year = 2026;

  return (
    <footer className={styles.footer}>
      <div className={styles.footer__inner}>
        <span>
          © {year} {profile.name}
        </span>
        <ShortcutsDialog locale={locale} />
        <span className={styles.footer__tech}>{dict.footer.builtWith}</span>
      </div>
    </footer>
  );
}