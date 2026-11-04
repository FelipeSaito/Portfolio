"use client";

import { useEffect, useRef } from "react";
import styles from "./ScrollRocket.module.scss";

/**
 * Indicador de leitura: um foguete sobe pela lateral direita conforme a
 * página rola e "pousa" no planeta do topo ao chegar no fim.
 * Em telas menores vira uma barra fina no topo.
 *
 * O progresso vai para a variável CSS --progress (0 a 1), sem re-renderizar o React.
 */
export function ScrollRocket() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      element.style.setProperty("--progress", progress.toFixed(4));
      element.dataset.arrived = String(progress > 0.98);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // A altura da página muda ao trocar de rota ou carregar imagens
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={styles.rocket} aria-hidden="true">
      <div className={styles.rocket__bar} />

      <div className={styles.rocket__rail}>
        <span className={styles.rocket__planet} />
        <span className={styles.rocket__track} />
        <span className={styles.rocket__trail} />

        <svg className={styles.rocket__ship} viewBox="0 0 24 38" width="24" height="38">
          <path className={styles.rocket__flame} d="M9.2 25 Q12 37 14.8 25 Z" />
          <path className={styles.rocket__fin} d="M7.4 15 L2.5 24.5 L7.6 22.5 Z" />
          <path className={styles.rocket__fin} d="M16.6 15 L21.5 24.5 L16.4 22.5 Z" />
          <path className={styles.rocket__body} d="M12 1 C17.5 6 18.5 14 17.2 23 H6.8 C5.5 14 6.5 6 12 1 Z" />
          <rect className={styles.rocket__nozzle} x="8.8" y="23" width="6.4" height="2.4" rx="1" />
          <circle className={styles.rocket__window} cx="12" cy="11" r="3" />
        </svg>
      </div>
    </div>
  );
}
