import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Página 404 única para os dois idiomas (src/app/global-not-found.tsx)
    globalNotFound: true,
  },
  sassOptions: {
    // Permite `@use "mixins"` sem caminho relativo em qualquer arquivo .scss
    loadPaths: [path.join(process.cwd(), "src/styles")],
    // Injeta os mixins automaticamente no topo de todo .module.scss
    additionalData: `@use "mixins" as *;\n`,
  },
};

export default nextConfig;
