import Link from "next/link";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher/LanguageSwitcher";
import { CommandPalette } from "@/components/ui/CommandPalette/CommandPalette";
import { SocialLinks } from "@/components/ui/SocialLinks/SocialLinks";
import { profile } from "@/data";
import { homePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import type { NavItem } from "@/types";
import styles from "./Header.module.scss";

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const dict = getDictionary(locale);

  const nav: NavItem[] = [
    { label: dict.nav.home, href: homePath(locale, dict.ids.home) },
    { label: dict.nav.projects, href: homePath(locale, dict.ids.projects) },
    { label: dict.nav.education, href: homePath(locale, dict.ids.education) },
    { label: dict.nav.contact, href: homePath(locale, dict.ids.contact) },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.header__inner}>
        <Link href={homePath(locale)} className={styles.header__logo}>
          {profile.firstName} <span className={styles.header__accent}>{profile.lastName}</span>
        </Link>

        <div className={styles.header__actions}>
          <nav aria-label={dict.nav.label}>
            <ul className={styles.header__nav}>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.header__link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <SocialLinks links={profile.socials} locale={locale} />

          {/* Botão "Buscar" + atalho Ctrl/⌘ + K */}
          <CommandPalette locale={locale} />

          <LanguageSwitcher locale={locale} />

          <Link href={homePath(locale, dict.ids.contact)} className={styles.header__cta}>
            {dict.nav.cta}
          </Link>
        </div>
      </div>
    </header>
  );
}
