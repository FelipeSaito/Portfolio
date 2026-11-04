import type { CSSProperties } from "react";
import { ParallaxLayers } from "./ParallaxLayers";
import styles from "./Starfield.module.scss";

interface Star {
  id: number;
  style: CSSProperties;
}

/** Camadas de profundidade: quanto maior o `depth`, mais a camada se move com o mouse. */
const LAYERS = [
  { name: "far", depth: 6, count: 22, size: 1.5 },
  { name: "mid", depth: 14, count: 16, size: 2 },
  { name: "near", depth: 26, count: 8, size: 3 },
] as const;

/** Gerador pseudoaleatório com semente fixa: as estrelas ficam iguais no servidor e no cliente. */
function createRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

function createStars(count: number, size: number, seed: number): Star[] {
  const random = createRandom(seed);

  return Array.from({ length: count }, (_, id) => ({
    id,
    style: {
      left: `${(random() * 100).toFixed(2)}%`,
      top: `${(random() * 100).toFixed(2)}%`,
      width: size,
      height: size,
      background: random() < 0.7 ? "#ffffff" : "#8fb8ff",
      animationDuration: `${(3 + random() * 5).toFixed(1)}s`,
      animationDelay: `${(random() * 5).toFixed(1)}s`,
    },
  }));
}

const STAR_LAYERS = LAYERS.map((layer, index) => ({
  ...layer,
  stars: createStars(layer.count, layer.size, 7 + index * 13),
}));

/** Fundo decorativo: brilhos, estrelas em 3 camadas (parallax com o mouse) e estrelas cadentes. */
export function Starfield() {
  return (
    <ParallaxLayers className={styles.starfield}>
      <div className={styles.starfield__layer} style={{ "--depth": 4 } as CSSProperties}>
        <span className={`${styles.starfield__glow} ${styles["starfield__glow--violet"]}`} />
        <span className={`${styles.starfield__glow} ${styles["starfield__glow--accent"]}`} />
        <span className={`${styles.starfield__glow} ${styles["starfield__glow--bottom"]}`} />
      </div>

      {STAR_LAYERS.map((layer) => (
        <div
          key={layer.name}
          className={styles.starfield__layer}
          style={{ "--depth": layer.depth } as CSSProperties}
        >
          {layer.stars.map((star) => (
            <span key={star.id} className={styles.starfield__star} style={star.style} />
          ))}
        </div>
      ))}

      <div className={styles.starfield__layer} style={{ "--depth": 14 } as CSSProperties}>
        <span className={`${styles.starfield__shooting} ${styles["starfield__shooting--one"]}`} />
        <span className={`${styles.starfield__shooting} ${styles["starfield__shooting--two"]}`} />
      </div>
    </ParallaxLayers>
  );
}
