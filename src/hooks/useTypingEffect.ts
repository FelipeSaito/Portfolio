"use client";

import { useEffect, useState } from "react";

interface TypingOptions {
  /** Intervalo entre cada letra digitada (ms). */
  typeSpeed?: number;
  /** Intervalo entre cada letra apagada (ms). */
  deleteSpeed?: number;
  /** Tempo parado com a palavra completa antes de apagar (ms). */
  pause?: number;
  /** Quando true, mostra a primeira palavra inteira, sem animar. */
  disabled?: boolean;
}

/**
 * Digita e apaga cada palavra de `words` em sequência, em loop.
 * Retorna o trecho visível no momento.
 */
export function useTypingEffect(
  words: string[],
  { typeSpeed = 90, deleteSpeed = 50, pause = 1400, disabled = false }: TypingOptions = {},
): string {
  const [wordIndex, setWordIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (disabled || words.length === 0) return;

    const word = words[wordIndex];
    let delay = deleting ? deleteSpeed : typeSpeed;
    if (!deleting && length === word.length) delay = pause;

    const timer = window.setTimeout(() => {
      if (!deleting && length < word.length) {
        setLength(length + 1);
      } else if (!deleting) {
        setDeleting(true);
      } else if (length > 0) {
        setLength(length - 1);
      } else {
        setDeleting(false);
        setWordIndex((wordIndex + 1) % words.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [words, wordIndex, length, deleting, typeSpeed, deleteSpeed, pause, disabled]);

  if (disabled) return words[0] ?? "";
  return words[wordIndex]?.slice(0, length) ?? "";
}
