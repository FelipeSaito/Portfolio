"use client";

import { useCallback, useEffect, useRef } from "react";
import { KonamiKeys } from "@/components/ui/KonamiKeys/KonamiKeys";
import { useIsApple } from "@/hooks/useIsApple";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import styles from "./ShortcutsDialog.module.scss";

function isTypingTarget(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

interface ShortcutsDialogProps {
  locale: Locale;
}

/**
 * Botão "Atalhos de teclado" (no rodapé) + janela com a lista de atalhos.
 * Também abre com a tecla "?" em qualquer lugar da página.
 */
export function ShortcutsDialog({ locale }: ShortcutsDialogProps) {
  const t = getDictionary(locale).shortcuts;
  const isApple = useIsApple();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const close = useCallback(() => dialogRef.current?.close(), []);

  // Tecla "?" abre a janela (fora de campos de texto)
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "?" && !event.ctrlKey && !event.metaKey && !isTypingTarget(event.target)) {
        event.preventDefault();
        open();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const mod = isApple ? "⌘" : "Ctrl";
  const rows: { keys: string[]; label: string }[] = [
    { keys: [mod, "K"], label: t.palette },
    { keys: ["↑", "↓"], label: t.navigate },
    { keys: ["Enter"], label: t.select },
    { keys: ["Esc"], label: t.escape },
    { keys: ["?"], label: t.help },
  ];

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        onClick={open}
        aria-haspopup="dialog"
        aria-keyshortcuts="Shift+Slash"
      >
        <kbd className={styles.key}>?</kbd>
        {t.button}
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="shortcuts-title"
        onClick={(event) => {
          // Clique no fundo escurecido fecha a janela
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className={styles.dialog__header}>
          <h2 id="shortcuts-title" className={styles.dialog__title}>
            {t.title}
          </h2>
          <button type="button" className={styles.dialog__close} onClick={close} aria-label={t.close}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <dl className={styles.dialog__list}>
          {rows.map((row) => (
            <div key={row.label} className={styles.dialog__row}>
              <dt className={styles.dialog__keys}>
                {row.keys.map((key, index) => (
                  <kbd key={`${key}-${index}`} className={styles.key}>
                    {key}
                  </kbd>
                ))}
              </dt>
              <dd className={styles.dialog__label}>{row.label}</dd>
            </div>
          ))}
        </dl>

        <div className={styles.dialog__secret}>
          <p className={styles["dialog__secret-title"]}>{t.secretTitle}</p>
          <p className={styles.dialog__label}>{t.secret}</p>
          {/* As teclas acendem conforme a pessoa digita; ao completar, a janela fecha para o hiperespaço aparecer */}
          <KonamiKeys locale={locale} onComplete={close} />
          <p className={styles["dialog__secret-try"]}>{t.secretTry}</p>
        </div>
      </dialog>
    </>
  );
}