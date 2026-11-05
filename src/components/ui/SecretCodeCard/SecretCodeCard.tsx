"use client";

import { useSyncExternalStore } from "react";
import { KonamiKeys } from "@/components/ui/KonamiKeys/KonamiKeys";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import styles from "./SecretCodeCard.module.scss";

// Lembra se a pessoa fechou o cartão (só no navegador dela).
const STORAGE_KEY = "portfolio:secret-card-dismissed";
const CHANGE_EVENT = "portfolio:secret-card";
let dismissedInMemory = false; // caso o navegador bloqueie o localStorage

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function isDismissed(): boolean {
  if (dismissedInMemory) return true;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function dismiss() {
  dismissedInMemory = true;
  try {
    window.localStorage.setItem(STORAGE_KEY, "1");
  } catch {
    // sem localStorage: fica escondido só até recarregar a página
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

interface SecretCodeCardProps {
  locale: Locale;
}

/**
 * Cartão flutuante no canto inferior esquerdo com o Código Konami.
 * As teclas acendem conforme a pessoa digita; completar ativa o hiperespaço.
 * Some em telas de toque e pode ser fechado (a escolha fica salva).
 */
export function SecretCodeCard({ locale }: SecretCodeCardProps) {
  const t = getDictionary(locale).shortcuts;
  // No servidor começa escondido, para não piscar antes de ler o localStorage
  const hidden = useSyncExternalStore(subscribe, isDismissed, () => true);

  if (hidden) return null;

  return (
    <aside className={styles.card} aria-label={t.secretTitle}>
      <div className={styles.card__header}>
        <p className={styles.card__title}>{t.floatTitle}</p>
        <button type="button" className={styles.card__close} onClick={dismiss} aria-label={t.dismiss}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
      </div>
      <KonamiKeys locale={locale} size="sm" />
      <p className={styles.card__hint}>{t.floatHint}</p>
    </aside>
  );
}