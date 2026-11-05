"use client";

import { useIsApple } from "@/hooks/useIsApple";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import styles from "./ShortcutHint.module.scss";

interface ShortcutHintProps {
  locale: Locale;
}

/** "Dica: pressione Ctrl K para navegar pelo site" — só aparece em telas com mouse/teclado. */
export function ShortcutHint({ locale }: ShortcutHintProps) {
  const t = getDictionary(locale).shortcuts;
  const isApple = useIsApple();

  return (
    <p className={styles.hint}>
      {t.hintStart} <kbd className={styles.hint__key}>{isApple ? "⌘" : "Ctrl"}</kbd>{" "}
      <kbd className={styles.hint__key}>K</kbd> {t.hintEnd}
    </p>
  );
}