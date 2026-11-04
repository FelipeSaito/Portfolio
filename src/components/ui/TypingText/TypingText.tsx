"use client";

import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useTypingEffect } from "@/hooks/useTypingEffect";
import styles from "./TypingText.module.scss";

interface TypingTextProps {
  prefix: string;
  words: string[];
  /** Palavra usada para juntar a última frase no texto para leitores de tela ("e" / "and"). */
  conjunction: string;
}

function joinWords(words: string[], conjunction: string): string {
  if (words.length <= 1) return words.join("");
  return `${words.slice(0, -1).join(", ")} ${conjunction} ${words[words.length - 1]}`;
}

export function TypingText({ prefix, words, conjunction }: TypingTextProps) {
  const reducedMotion = usePrefersReducedMotion();
  const typed = useTypingEffect(words, { disabled: reducedMotion });

  return (
    <p className={styles.typing}>
      {/* Leitores de tela leem a frase completa uma única vez */}
      <span className="sr-only">
        {prefix} {joinWords(words, conjunction)}.
      </span>

      {/* A animação é só visual */}
      <span aria-hidden="true">
        {prefix} <span className={styles.typing__word}>{typed}</span>
        <span className={styles.typing__caret} />
      </span>
    </p>
  );
}
