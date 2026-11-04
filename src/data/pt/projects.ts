import type { Project } from "@/types";

// Cada projeto gera automaticamente uma página em /projetos/<slug>.
// A versão em inglês fica em src/data/en/projects.ts, com o mesmo `slug`.
// As imagens ficam em public/images/projetos/<pasta>/ e são referenciadas
// a partir de /public (ex.: "/images/projetos/<pasta>/tela.png").
export const projects: Project[] = [
  {
    slug: "gestao-de-cozinha-pastel-saito",
    title: "Gestão de Cozinha — Pastel Saito",
    platform: "web",
    status: "em-evolucao",
    context: "Projeto real · Negócio da família",
    summary:
      "Sistema de gestão para uma pastelaria real, conectando estoque, produção e operação de feiras com Next.js, TypeScript e Firebase.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "CSS Modules",
      "Firebase Auth",
      "Cloud Firestore",
      "Firebase Admin SDK",
      "Zod",
      "Context API",
      "Vitest",
      "ESLint",
      "Vercel",
    ],
    image: {
      src: "/images/projetos/gestao-de-cozinha/estoque-principal.png",
      alt: "Tela do estoque principal do sistema Gestão de Cozinha, com indicadores de itens cadastrados, estoque baixo, próximos do vencimento e valor estimado, busca de ingredientes e menu lateral com estoque, produção, feiras e gestão.",
      width: 2180,
      height: 948,
      caption: "Estoque principal: indicadores, busca de ingredientes e acesso às transferências.",
    },
    // Adicione aqui os links quando o repositório e a demonstração forem públicos:
    // { label: "GitHub", href: "https://github.com/..." },
    // { label: "Demonstração", href: "https://..." },
    links: [],
    sections: [
      {
        id: "contexto",
        title: "Contexto",
        paragraphs: [
          "O Pastel Saito é o negócio da minha família: produzimos e vendemos pastéis em feiras e condomínios. A operação envolve compra de ingredientes, preparo na cozinha, produção de massa, armazenamento em freezers e a logística de cada feira.",
          "O sistema nasceu da necessidade real de organizar essa rotina. Não é um trabalho acadêmico: é um projeto aplicado ao negócio, que segue em evolução.",
        ],
      },
      {
        id: "problema",
        title: "Problema",
        paragraphs: [
          "As etapas da operação não conversavam entre si. Era difícil saber quais ingredientes estavam disponíveis, o que já tinha sido enviado à cozinha, quanto precisava ser produzido para cada feira e quais produtos voltavam no fim do dia.",
          "Também faltava um jeito de registrar divergências, como uma quantidade recebida diferente da enviada, e de acompanhar o histórico de movimentações.",
        ],
      },
      {
        id: "meu-papel",
        title: "Meu papel",
        items: [
          "Levantamento das necessidades a partir da rotina do negócio.",
          "Definição dos fluxos entre estoque, cozinha, produção e feiras.",
          "Desenvolvimento da interface e integração com o Firebase.",
          "Desenvolvimento iterativo: implementar, testar os fluxos e ajustar conforme os problemas encontrados no uso.",
          "Uso de ferramentas de IA como apoio ao desenvolvimento e à resolução de problemas.",
        ],
      },
      {
        id: "solucao",
        title: "Solução",
        paragraphs: [
          "Uma aplicação web em Next.js com App Router e TypeScript, que conecta as etapas da operação em um só lugar. Os dados ficam no Cloud Firestore, as rotas de API usam o Firebase Admin SDK, as validações são feitas com Zod e o estado compartilhado é gerenciado com Context API.",
          "O dono acessa com e-mail e senha, e cada funcionário entra com um PIN individual, com permissões definidas por perfil.",
        ],
      },
      {
        id: "funcionalidades",
        title: "Funcionalidades",
        items: [
          "Estoque principal com entradas manuais e importação de XML de NF-e.",
          "Controle de ingredientes por quantidade, lote, validade e custo.",
          "Transferências para o estoque da cozinha, com conferência de recebimento e justificativa de divergências.",
          "Registro de consumo de ingredientes na produção.",
          "Acompanhamento da produção de massa, do armazenamento em freezers e das retiradas.",
          "Planejamento de pastéis por sabor, feira e data.",
          "Conferência das saídas, fechamento das feiras e controle de sobras e reaproveitamentos.",
          "Fichas técnicas com ingredientes, rendimento e modo de preparo.",
          "Gestão de fornecedores e de bebidas do bar.",
          "Relatórios por período com exportação em CSV.",
          "Login do dono por e-mail e senha e acesso de funcionários por PIN, com permissões por perfil.",
        ],
      },
      {
        id: "desafios-tecnicos",
        title: "Desafios técnicos",
        items: [
          "Transformar uma necessidade real do negócio em fluxos de software claros para quem usa no dia a dia.",
          "Conectar estoque, cozinha, produção e feiras, garantindo que cada movimentação se reflita nas etapas seguintes.",
          "Manter a persistência no Firebase e a consistência das movimentações, como saldos e históricos.",
          "Criar uma interface responsiva para uso operacional, inclusive em telas menores.",
          "Implementar autenticação com dois modos de acesso e permissões por perfil.",
        ],
      },
      {
        id: "validacao",
        title: "Validação",
        paragraphs: [
          "Os cálculos e as regras de negócio são validados com testes automatizados em Vitest, e o código passa pelo ESLint.",
          "Também valido os fluxos manualmente. Um exemplo: transferi 5 kg de carne de um estoque de 20 kg. O saldo passou para 15 kg, e a alteração apareceu tanto na tabela quanto no formulário de transferência. Depois, atualizei a página para confirmar que os dados continuavam persistidos no Firestore.",
        ],
      },
      {
        id: "aprendizados",
        title: "Resultados e aprendizados",
        paragraphs: [
          "O sistema centraliza as informações operacionais e permite acompanhar os registros entre as etapas, do estoque até o fechamento das feiras.",
          "No desenvolvimento, ganhei experiência com autenticação e permissões, integração entre front-end e back-end, persistência de dados e validação de regras de negócio. O projeto segue em evolução, com ajustes feitos a partir do uso real.",
        ],
      },
    ],
  },
  {
    slug: "festeja-aki",
    title: "Festeja Aki",
    platform: "web",
    status: "concluido",
    context: "SaaS de reservas · Full stack",
    summary:
      "SaaS de reservas para salão de festas, com calendário de fins de semana, controle de status, painel admin protegido por JWT e envio automático para WhatsApp.",
    stack: ["Next.js", "MongoDB", "JWT", "CSS Modules", "Vercel"],
    image: {
      src: "/images/projetos/festeja-aki/capa.jpg",
      alt: "Página inicial do Festeja Aki: foto desfocada de uma mesa de festa com velas, o título \"Transforme momentos especiais em memórias inesquecíveis\" e o botão amarelo \"Reservar agora\".",
      width: 2512,
      height: 1183,
      caption: "Página inicial com chamada para reserva.",
    },
    links: [
      {
        label: "Ver deploy",
        href: "https://projeto-festeja-aki-z5di-gj6slkdxf-felipesaitos-projects.vercel.app/",
      },
      // { label: "GitHub", href: "https://github.com/..." },
    ],
    notice:
      "O banco de dados está offline no momento. O site abre normalmente, mas as reservas e o painel admin podem não funcionar.",
    sections: [
      {
        id: "sobre",
        title: "Sobre o projeto",
        paragraphs: [
          "O Festeja Aki é um sistema de reservas para salão de festas. O cliente escolhe uma data disponível no calendário e envia a reserva, que é acompanhada pelo administrador em um painel protegido.",
        ],
      },
      {
        id: "funcionalidades",
        title: "Funcionalidades",
        items: [
          "Calendário de reservas restrito a finais de semana.",
          "Controle de status das reservas: Pendente, Confirmada e Cancelada.",
          "Painel administrativo protegido por autenticação JWT.",
          "Envio automático da reserva para o WhatsApp.",
        ],
      },
      {
        id: "autenticacao",
        title: "Autenticação",
        paragraphs: [
          "O acesso ao painel admin usa JWT com a role \"admin\", armazenado em um cookie httpOnly. Assim, o token não fica acessível ao JavaScript do navegador, o que reduz a exposição a ataques XSS.",
        ],
      },
      {
        id: "arquitetura",
        title: "Arquitetura",
        paragraphs: [
          "A aplicação usa o Pages Router do Next.js, com as rotas de API no mesmo projeto. Os dados ficam no MongoDB, e o deploy é feito na Vercel.",
        ],
        items: [
          "pages/: páginas da aplicação e rotas de API (incluindo as de reservas).",
          "models/: modelos de dados do MongoDB.",
          "lib/: conexão com o banco e utilitários de autenticação.",
          "components/: componentes de interface reutilizáveis, estilizados com CSS Modules.",
        ],
      },
    ],
  },
  {
    slug: "app-financeiro-mobile",
    title: "App financeiro mobile",
    platform: "mobile",
    status: "concluido",
    context: "FIAP Pos Tech · Fase 3 · Time de 4 pessoas",
    summary:
      "App em React Native com Firebase, feito por um time de quatro pessoas. Conduzi o setup do projeto e fiquei responsável pelo dashboard: agregações, gráficos e animações.",
    stack: ["React Native", "Expo", "Firebase", "TypeScript"],
    image: {
      src: "/images/projetos/app-financeiro-mobile/dashboard.png",
      alt: "Tela inicial do app financeiro mobile: cartão com saudação, saldo em conta, totais de receitas e despesas e, abaixo, o extrato com as últimas transações.",
      width: 306,
      height: 672,
      caption: "Tela inicial com saldo, receitas, despesas e extrato (dados de teste).",
    },
    links: [
      { label: "GitHub", href: "https://github.com/SEU-USUARIO/REPOSITORIO" },
      { label: "Demo em vídeo", href: "https://www.youtube.com/" },
    ],
    sections: [
      {
        id: "desafio",
        title: "O desafio",
        paragraphs: [
          "Levar a aplicação financeira para o mobile, com autenticação persistente, dados por usuário no Firestore e um dashboard com gráficos e animações fluidas.",
        ],
      },
      {
        id: "contribuicao",
        title: "Minha contribuição",
        items: [
          "Setup do repositório, da organização no GitHub e das regras de proteção da branch principal.",
          "Definição dos tipos compartilhados como contrato entre as frentes do time.",
          "Dashboard com agregações dos dados, gráficos e animações.",
          "Tema derivado do Figma e README do projeto.",
        ],
      },
      {
        id: "resultados",
        title: "Resultados e aprendizados",
        items: ["[DESCREVA UM RESULTADO OU APRENDIZADO]"],
      },
    ],
  },
];
