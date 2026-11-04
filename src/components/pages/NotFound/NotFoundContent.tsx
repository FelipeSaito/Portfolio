import Link from "next/link";
import { homePath, type Locale } from "@/i18n/config";
import styles from "./NotFoundContent.module.scss";

const text = {
  pt: {
    title: "Perdido no espaço",
    message: "Esta página não existe ou mudou de endereço.",
    home: "Voltar ao início",
    projects: "Ver projetos",
    projectsHash: "projetos",
  },
  en: {
    title: "Lost in space",
    message: "This page doesn't exist or has moved.",
    home: "Back to home",
    projects: "See projects",
    projectsHash: "projects",
  },
} satisfies Record<Locale, Record<string, string>>;

interface NotFoundContentProps {
  locale: Locale;
  /** Ocupa a tela inteira (usado na 404 global, que não tem header). */
  fullScreen?: boolean;
}

/** Conteúdo da página 404, usado pelas páginas not-found de cada idioma e pela 404 global. */
export function NotFoundContent({ locale, fullScreen = false }: NotFoundContentProps) {
  const t = text[locale];

  return (
    <section
      className={`${styles["not-found"]} ${fullScreen ? styles["not-found--full"] : ""}`}
      aria-labelledby="not-found-title"
    >
      <p className={styles["not-found__code"]} aria-hidden="true">
        404
      </p>
      <h1 id="not-found-title" className={styles["not-found__title"]}>
        {t.title}
      </h1>
      <p className={styles["not-found__text"]}>{t.message}</p>
      <div className={styles["not-found__links"]}>
        <Link href={homePath(locale)} className={styles["not-found__primary"]}>
          {t.home}
        </Link>
        <Link href={homePath(locale, t.projectsHash)} className={styles["not-found__secondary"]}>
          {t.projects}
        </Link>
      </div>
    </section>
  );
}
