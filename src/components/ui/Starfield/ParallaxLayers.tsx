"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ParallaxLayersProps {
  className?: string;
  children: ReactNode;
}

/**
 * Atualiza as variáveis CSS --px e --py (de -1 a 1) conforme a posição do mouse.
 * Cada camada filha usa essas variáveis multiplicadas pela sua própria --depth.
 *
 * Não roda em telas de toque nem com "reduzir movimento" ativado.
 */
export function ParallaxLayers({ className, children }: ParallaxLayersProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reducedMotion || !finePointer) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const apply = () => {
      frame = 0;
      element.style.setProperty("--px", x.toFixed(3));
      element.style.setProperty("--py", y.toFixed(3));
    };

    const handlePointerMove = (event: PointerEvent) => {
      x = (event.clientX / window.innerWidth - 0.5) * 2;
      y = (event.clientY / window.innerHeight - 0.5) * 2;
      if (!frame) frame = window.requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {children}
    </div>
  );
}
