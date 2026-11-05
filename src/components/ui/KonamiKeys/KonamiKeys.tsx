"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import styles from "./KonamiKeys.module.scss";

/** Teclas esperadas (event.key em minúsculas) e o símbolo mostrado na tela. */
const SEQUENCE = [
  { key: "arrowup", label: "↑" },
  { key: "arrowup", label: "↑" },
  { key: "arrowdown", label: "↓" },
  { key: "arrowdown", label: "↓" },
  { key: "arrowleft", label: "←" },
  { key: "arrowright", label: "→" },
  { key: "arrowleft", label: "←" },
  { key: "arrowright", label: "→" },
  { key: "b", label: "B" },
  { key: "a", label: "A" },
];

function isTypingTarget(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

interface KonamiKeysProps {
  locale: Locale;
  /** Chamado quando a sequência é completada (o hiperespaço já dispara sozinho). */
  onComplete?: () => void;
  size?: "sm" | "md";
}

/**
 * Mostra ↑ ↑ ↓ ↓ ← → ← → B A e acende cada tecla conforme a pessoa digita.
 * Errou, zera. A ativação do hiperespaço fica no componente Hyperspace.
 */
export function KonamiKeys({ locale, onComplete, size = "md" }: KonamiKeysProps) {
  const t = getDictionary(locale).shortcuts;
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);
  const resetTimer = useRef<number | undefined>(undefined);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    function update(value: number) {
      progressRef.current = value;
      setProgress(value);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (isTypingTarget(event.target)) return;
      const key = event.key.toLowerCase();
      const current = progressRef.current;
      if (current >= SEQUENCE.length) return; // aguardando o reset

      if (key === SEQUENCE[current].key) {
        const next = current + 1;
        update(next);
        if (next === SEQUENCE.length) {
          onCompleteRef.current?.();
          // Mantém tudo aceso por um instante e recomeça
          resetTimer.current = window.setTimeout(() => update(0), 1600);
        }
      } else if (current > 0) {
        update(key === SEQUENCE[0].key ? 1 : 0);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(resetTimer.current);
    };
  }, []);

  const done = progress === SEQUENCE.length;

  return (
    <span className={`${styles.keys} ${styles[`keys--${size}`]} ${done ? styles["keys--done"] : ""}`}>
      <span className="sr-only">{t.secretSequence}</span>
      {SEQUENCE.map((item, index) => (
        <kbd
          key={index}
          aria-hidden="true"
          className={`${styles.keys__key} ${index < progress ? styles["keys__key--lit"] : ""}`}
        >
          {item.label}
        </kbd>
      ))}
    </span>
  );
}