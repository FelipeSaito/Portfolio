"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import styles from "./Hyperspace.module.scss";

/** Nome do evento que a paleta de comandos dispara para ativar o efeito. */
export const HYPERSPACE_EVENT = "portfolio:hyperspace";

const KONAMI = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];
const DURATION = 4200; // ms
const STAR_COUNT = 420;
const COLORS = ["#ffffff", "#ffffff", "#8fb8ff", "#22e5d8", "#a98bff"];

interface WarpStar {
  x: number;
  y: number;
  z: number;
  color: string;
}

function createStar(): WarpStar {
  return {
    x: (Math.random() - 0.5) * 2,
    y: (Math.random() - 0.5) * 2,
    z: Math.random() * 0.9 + 0.1,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
  };
}

/** Velocidade ao longo do salto: acelera, mantém e desacelera. */
function speedAt(t: number): number {
  if (t < 0.35) return 0.002 + (t / 0.35) ** 2 * 0.045;
  if (t < 0.75) return 0.047;
  return 0.047 * Math.max(0, 1 - (t - 0.75) / 0.25) + 0.002;
}

function isTypingTarget(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

/**
 * Easter egg: o Código Konami (↑ ↑ ↓ ↓ ← → ← → B A) ou o comando
 * "Modo hiperespaço" da paleta ativam um salto para o hiperespaço.
 * Com "reduzir movimento" ativado, mostra só a mensagem, sem animação.
 */
interface HyperspaceProps {
  locale: Locale;
}

export function Hyperspace({ locale }: HyperspaceProps) {
  const t = getDictionary(locale).hyperspace;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);
  const [message, setMessage] = useState("");

  const activate = useCallback(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setMessage(t.reduced);
      window.setTimeout(() => setMessage(""), 3500);
      return;
    }
    setMessage(t.start);
    setActive(true);
  }, [t]);

  // Escuta o Código Konami e o evento disparado pela paleta de comandos
  useEffect(() => {
    let position = 0;

    function handleKeyDown(event: KeyboardEvent) {
      if (isTypingTarget(event.target)) return;
      const key = event.key.toLowerCase();

      if (key === KONAMI[position]) {
        position += 1;
        if (position === KONAMI.length) {
          position = 0;
          activate();
        }
      } else {
        position = key === KONAMI[0] ? 1 : 0;
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener(HYPERSPACE_EVENT, activate);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener(HYPERSPACE_EVENT, activate);
    };
  }, [activate]);

  // Animação no canvas enquanto o efeito está ativo
  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: STAR_COUNT }, createStar);
    const start = performance.now();
    let frame = 0;

    const draw = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      const speed = speedAt(t);
      const { width, height } = canvas;
      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.max(width, height) * 0.5;

      // Fundo semitransparente deixa um rastro atrás das estrelas
      context.fillStyle = "rgba(7, 8, 12, 0.32)";
      context.fillRect(0, 0, width, height);
      context.lineCap = "round";

      for (const star of stars) {
        const previousZ = star.z;
        star.z -= speed;

        if (star.z <= 0.02) {
          Object.assign(star, createStar(), { z: 1 });
          continue;
        }

        const x1 = cx + (star.x / previousZ) * scale;
        const y1 = cy + (star.y / previousZ) * scale;
        const x2 = cx + (star.x / star.z) * scale;
        const y2 = cy + (star.y / star.z) * scale;

        context.strokeStyle = star.color;
        context.globalAlpha = Math.min(1, (1 - star.z) * 1.4);
        context.lineWidth = Math.max(0.6, (1 - star.z) * 2.6) * ratio;
        context.beginPath();
        context.moveTo(x1, y1);
        context.lineTo(x2, y2);
        context.stroke();
      }
      context.globalAlpha = 1;

      if (t < 1) frame = window.requestAnimationFrame(draw);
    };
    frame = window.requestAnimationFrame(draw);

    const finish = () => {
      setActive(false);
      setMessage("");
    };
    const timer = window.setTimeout(finish, DURATION + 400);

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") finish();
    };
    window.addEventListener("keydown", handleEscape);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", handleEscape);
    };
  }, [active]);

  return (
    <>
      <div className={`${styles.hyperspace} ${active ? styles["hyperspace--active"] : ""}`} aria-hidden="true">
        {active && <canvas ref={canvasRef} className={styles.hyperspace__canvas} />}
      </div>

      <p
        className={`${styles.hyperspace__message} ${message ? styles["hyperspace__message--visible"] : ""}`}
        role="status"
        aria-live="polite"
      >
        {message}
      </p>
    </>
  );
}
