"use client";

import { usePathname } from "next/navigation";
import { switchLocalePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import styles from "./LanguageSwitcher.module.scss";

interface LanguageSwitcherProps {
  locale: Locale;
}

/** Link "EN" / "PT" que leva para a mesma página no outro idioma. */
export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const dict = getDictionary(locale);
  const target: Locale = locale === "pt" ? "en" : "pt";

  return (
    // <a> em vez de <Link>: cada idioma tem o próprio layout raiz,
    // então a troca já recarrega a página de qualquer forma.
    <a
      href={switchLocalePath(pathname, target)}
      hrefLang={dict.language.switchLang}
      lang={dict.language.switchLang}
      aria-label={dict.language.switchLabel}
      className={styles.switcher}
    >
      {dict.language.switchTo}
    </a>
  );
}
