import type { Metadata } from "next";
import { NotFoundContent } from "@/components/pages/NotFound/NotFoundContent";
import { fontVariables } from "./fonts";
import "./globals.scss";

// Página 404 para endereços que não existem em nenhum idioma (ex.: /qualquer-coisa).
// Como o site tem dois layouts raiz (pt e en), o Next.js precisa desta página global.
// Projetos inexistentes usam as páginas not-found de cada idioma, com header e footer.

export const metadata: Metadata = {
  title: "404 — Página não encontrada",
};

export default function GlobalNotFound() {
  return (
    <html lang="pt-BR" className={fontVariables}>
      <body>
        <main>
          <NotFoundContent locale="pt" fullScreen />
        </main>
      </body>
    </html>
  );
}
