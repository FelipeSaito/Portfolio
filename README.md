# Portfólio — Felipe Saito

Portfólio pessoal bilíngue (português e inglês) feito com **Next.js 16 (App Router)**,
**TypeScript** e **SCSS Modules (BEM)**.

- Português: `/` e `/projetos/<slug>`
- Inglês: `/en` e `/en/projects/<slug>`

## Como rodar

```bash
npm install
npm run dev     # http://localhost:3000 (e http://localhost:3000/en)
npm run build   # build de produção
npm run lint
```

> Requer Node.js 20.9 ou superior (`nvm install 22` e `nvm use 22` no nvm-windows).

## Estrutura

```
src/
├── app/
│   ├── (pt)/                    # Site em português (o nome entre parênteses não aparece na URL)
│   │   ├── layout.tsx           # <html lang="pt-BR">
│   │   ├── page.tsx             # /
│   │   ├── not-found.tsx        # 404 com header e footer
│   │   └── projetos/[slug]/     # /projetos/<slug>
│   ├── (en)/en/                 # Site em inglês
│   │   ├── layout.tsx           # <html lang="en">
│   │   ├── page.tsx             # /en
│   │   ├── not-found.tsx
│   │   └── projects/[slug]/     # /en/projects/<slug>
│   ├── global-not-found.tsx     # 404 para endereços que não existem em nenhum idioma
│   ├── fonts.ts                 # Fontes (Outfit e JetBrains Mono)
│   └── globals.scss             # Design tokens (CSS variables) e estilos base
├── assets/images/               # Imagens importadas pelo código (foto de perfil)
├── components/
│   ├── layout/                  # SiteDocument (<html>), Header, Footer, LanguageSwitcher
│   ├── pages/                   # HomePage, ProjectPage, NotFound (usados pelos dois idiomas)
│   ├── sections/                # Hero, Projects, Education, Testimonials, Contact
│   └── ui/                      # TypingText, Starfield, ScrollRocket, CommandPalette, Hyperspace...
├── data/                        # TODO o conteúdo do site: edite aqui, não nos componentes
│   ├── profile.ts               # Nome, e-mail, domínio e redes (iguais nos dois idiomas)
│   ├── pt/                      # Conteúdo em português
│   │   ├── site.ts              # Bio, frases do texto digitando, currículo
│   │   ├── projects.ts          # Projetos e estudos de caso
│   │   ├── education.ts         # Formações
│   │   └── testimonials.ts      # Depoimentos (a seção some se a lista estiver vazia)
│   ├── en/                      # Os mesmos arquivos, em inglês
│   └── index.ts                 # getSite, getProjects... (os componentes leem daqui)
├── i18n/
│   ├── config.ts                # Idiomas e helpers de URL (homePath, projectPath...)
│   ├── dictionaries.ts          # Textos fixos da interface (botões, títulos, avisos)
│   └── metadata.ts              # Título, descrição, prévia de link e hreflang
├── hooks/                       # useTypingEffect, usePrefersReducedMotion
├── styles/_mixins.scss          # Mixins (container, card, breakpoints...)
└── types/index.ts               # Tipos compartilhados
```

Cada componente fica em uma pasta própria com o `.tsx` e o `.module.scss` lado a lado.

### Como editar o conteúdo nos dois idiomas

- **Texto de um projeto, bio ou formação:** edite o arquivo em `src/data/pt/` e o arquivo
  com o mesmo nome em `src/data/en/`.
- **Novo projeto:** adicione nos dois `projects.ts`, com o **mesmo `slug`** e na mesma ordem.
  O `slug` é o que liga a página em português à página em inglês.
- **Botões, títulos de seção e avisos:** ficam em `src/i18n/dictionaries.ts`.
- **E-mail, domínio e redes sociais:** só em `src/data/profile.ts`.

### Imports

- Use sempre o alias `@/` para tudo que está em `src/`, ex.: `import { getProjects } from "@/data"`.
- Nos arquivos `.scss` **não é preciso** escrever `@use` para os mixins: o `next.config.ts`
  injeta `@use "mixins" as *;` automaticamente em todos eles. Basta usar `@include card;`.
- Cores, fontes e raios são CSS variables definidas em `src/app/globals.scss`
  (ex.: `var(--color-accent)`).
- Atenção às maiúsculas nos nomes de arquivos: a Vercel roda em Linux e diferencia
  `ScrollRocket.module.scss` de `Scrollrocket.module.scss`.

## Recursos

- **Paleta de comandos:** `Ctrl + K` (ou `⌘ + K`) para navegar pelo site.
- **Modo hiperespaço:** Código Konami (↑ ↑ ↓ ↓ ← → ← → B A) ou pela paleta.
- **Foguete de progresso:** na lateral em telas largas, barra no topo em telas menores.
- **Parallax:** estrelas em 3 camadas que acompanham o mouse.

## Checklist para publicar

- [ ] `src/data/profile.ts`: domínio, e-mail e links das redes sociais
- [ ] `src/data/pt/education.ts` e `src/data/en/education.ts`: anos e resumo da graduação
- [ ] `src/data/pt/projects.ts` e `src/data/en/projects.ts`: links dos repositórios, demo e resultados
- [ ] Currículo em PDF em `public/curriculo-felipe-saito.pdf` (opcional: versão em inglês)
- [ ] Depoimentos reais em `src/data/pt/testimonials.ts` e `src/data/en/testimonials.ts` (opcional)
- [ ] Deploy na Vercel e conferir o Lighthouse (meta: 95+ em todas as categorias)

## Acessibilidade

- Link "Pular para o conteúdo", landmarks semânticos e hierarquia de títulos.
- `<html lang>` correto em cada idioma e `hreflang` para os buscadores.
- O texto digitando é decorativo (`aria-hidden`); leitores de tela recebem a frase completa.
- Com "reduzir movimento" ativado no sistema, as animações param e o texto aparece fixo.
- Foco visível em todos os links e alvos de toque de pelo menos 44 px.
