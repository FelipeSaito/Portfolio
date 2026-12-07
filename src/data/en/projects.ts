import type { Project } from "@/types";

// Versão em inglês de src/data/pt/projects.ts.
// Mantenha o mesmo `slug`, a mesma ordem e as mesmas imagens/links da versão em português:
// só os textos mudam. Cada projeto gera uma página em /en/projects/<slug>.
export const projects: Project[] = [
  {
    slug: "gestao-de-cozinha-pastel-saito",
    title: "Kitchen Management — Pastel Saito",
    platform: "web",
    status: "em-evolucao",
    context: "Real-world project · Family business",
    summary:
      "Management system for a real pastel shop, connecting inventory, production and street-market operations with Next.js, TypeScript and Firebase.",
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
      alt: "Main inventory screen of the Kitchen Management system, with indicators for registered items, low stock, items close to expiring and estimated value, an ingredient search and a side menu with inventory, production, markets and management.",
      width: 2180,
      height: 948,
      caption: "Main inventory: indicators, ingredient search and access to transfers.",
    },
    links: [],
    sections: [
      {
        id: "context",
        title: "Context",
        paragraphs: [
          "Pastel Saito is my family's business: we make and sell pastéis (Brazilian fried pastries) at street markets and residential complexes. The operation involves buying ingredients, prepping in the kitchen, making dough, storing it in freezers and handling the logistics of each market day.",
          "The system was born from a real need to organize that routine. It isn't an academic assignment: it's a project applied to the business, and it keeps evolving.",
        ],
      },
      {
        id: "problem",
        title: "Problem",
        paragraphs: [
          "The steps of the operation didn't talk to each other. It was hard to know which ingredients were available, what had already been sent to the kitchen, how much needed to be produced for each market and which products came back at the end of the day.",
          "There was also no way to record discrepancies, such as a received quantity different from what was sent, or to follow the history of stock movements.",
        ],
      },
      {
        id: "my-role",
        title: "My role",
        items: [
          "Gathering requirements from the business's daily routine.",
          "Defining the flows between inventory, kitchen, production and markets.",
          "Building the interface and integrating it with Firebase.",
          "Iterative development: implementing, testing the flows and adjusting based on problems found in real use.",
          "Using AI tools to support development and problem-solving.",
        ],
      },
      {
        id: "solution",
        title: "Solution",
        paragraphs: [
          "A web application built with Next.js (App Router) and TypeScript that brings every step of the operation into one place. Data lives in Cloud Firestore, API routes use the Firebase Admin SDK, validation is done with Zod and shared state is managed with the Context API.",
          "The owner signs in with email and password, and each employee signs in with an individual PIN, with permissions defined by role.",
        ],
      },
      {
        id: "features",
        title: "Features",
        items: [
          "Main inventory with manual entries and import of NF-e XML files (Brazilian electronic invoices).",
          "Ingredient tracking by quantity, batch, expiration date and cost.",
          "Transfers to the kitchen inventory, with receipt checks and justification of discrepancies.",
          "Logging of ingredient usage in production.",
          "Tracking of dough production, freezer storage and withdrawals.",
          "Planning of pastéis by flavor, market and date.",
          "Checking of outgoing products, market closing and control of leftovers and reuse.",
          "Recipe cards with ingredients, yield and preparation steps.",
          "Management of suppliers and bar drinks.",
          "Reports by period with CSV export.",
          "Owner login with email and password and employee access by PIN, with role-based permissions.",
        ],
      },
      {
        id: "technical-challenges",
        title: "Technical challenges",
        items: [
          "Turning a real business need into software flows that are clear for day-to-day users.",
          "Connecting inventory, kitchen, production and markets so that every movement is reflected in the following steps.",
          "Keeping data persisted in Firebase and stock movements consistent, such as balances and history.",
          "Building a responsive interface for operational use, including on smaller screens.",
          "Implementing authentication with two sign-in methods and role-based permissions.",
        ],
      },
      {
        id: "validation",
        title: "Validation",
        paragraphs: [
          "Calculations and business rules are validated with automated tests in Vitest, and the code is checked with ESLint.",
          "I also validate the flows manually. One example: I transferred 5 kg of beef from a 20 kg stock. The balance went down to 15 kg, and the change showed up both in the table and in the transfer form. Then I reloaded the page to confirm the data was still persisted in Firestore.",
        ],
      },
      {
        id: "learnings",
        title: "Results and learnings",
        paragraphs: [
          "The system centralizes operational information and makes it possible to follow records across every step, from inventory to the closing of each market.",
          "Along the way, I gained experience with authentication and permissions, front-end and back-end integration, data persistence and business-rule validation. The project keeps evolving, with adjustments driven by real use.",
        ],
      },
    ],
  },
  {
    slug: "festeja-aki",
    title: "Festeja Aki",
    platform: "web",
    status: "concluido",
    context: "Real-world project · Full stack",
    summary:
      "Booking system for a real party venue: customers pick a date on the calendar, the request goes straight to WhatsApp and the owner manages everything in a protected admin panel.",
    stack: ["Next.js", "Firebase", "JWT", "CSS Modules", "Vercel"],
    image: {
      src: "/images/projetos/festeja-aki/capa.jpg",
      alt: "Festeja Aki home page: a blurred photo of a party table with candles, the headline \"Transforme momentos especiais em memórias inesquecíveis\" (Turn special moments into unforgettable memories) and a yellow \"Reservar agora\" (Book now) button.",
      width: 2512,
      height: 1183,
      caption: "Home page: the venue's presentation and a direct call to book (the site itself is in Portuguese).",
    },
    links: [
      {
        label: "Live site",
        href: "https://projeto-festeja-aki.vercel.app/",
      },
    ],
    sections: [
      {
        id: "context",
        title: "Context",
        paragraphs: [
          "Festeja Aki is a booking system built for a real party venue. The goal was to give the venue its own page, where customers can see the space and request a date, instead of relying only on back-and-forth messages.",
          "I built the whole application: the public page, the admin panel, the API and the database integration.",
        ],
      },
      {
        id: "problem",
        title: "Problem",
        paragraphs: [
          "A party venue needs quick answers to three questions: which dates are still available, which requests are waiting for confirmation and how to reach the customer. Without a system, this information can end up scattered across chats and notes, which increases the risk of mix-ups with dates.",
        ],
      },
      {
        id: "solution",
        title: "Solution",
        paragraphs: [
          "A Next.js application with two sides. On the public page, customers see the venue and pick a date on a calendar that only shows weekends. In the admin panel, the owner follows the requests and updates the status of each booking.",
          "Every new request is automatically forwarded to WhatsApp, to speed up contact with the customer.",
        ],
      },
      {
        id: "features",
        title: "Features",
        items: [
          "Home page presenting the venue with a direct call to book.",
          "Booking calendar restricted to weekends.",
          "Automatic forwarding of each request to WhatsApp.",
          "Admin panel to follow bookings and change their status: Pending, Confirmed or Cancelled.",
          "Admin-only access to the panel.",
        ],
      },
      {
        id: "security",
        title: "Authentication and security",
        paragraphs: [
          "The admin login issues a JWT with the \"admin\" role, stored in an httpOnly cookie. Since the page's JavaScript can't read that cookie, the token is protected against XSS attacks. The panel only opens when the token is valid and carries admin permission.",
        ],
      },
      {
        id: "architecture",
        title: "Architecture",
        paragraphs: [
          "The application uses the Next.js Pages Router, with the API routes in the same project. Data is stored in Firebase, styles use CSS Modules and the app is deployed on Vercel.",
        ],
        items: [
          "pages/: application pages and API routes, including the booking routes.",
          "models/: data models.",
          "lib/: database connection and authentication utilities.",
          "components/: reusable interface components.",
        ],
      },
      {
        id: "learnings",
        title: "Learnings",
        paragraphs: [
          "This project covered the full cycle of a web application: data modeling in Firebase, API routes in Next.js, authentication with JWT and httpOnly cookies, WhatsApp integration and deployment on Vercel.",
        ],
      },
    ],
  },
  {
    slug: "app-financeiro-mobile",
    title: "Mobile finance app",
    platform: "mobile",
    status: "concluido",
    context: "FIAP Pos Tech · Phase 3 · Team of 4",
    summary:
      "React Native app with Firebase, built by a team of four. I led the project setup and owned the dashboard: data aggregation, charts and animations.",
    stack: ["React Native", "Expo", "Firebase", "TypeScript"],
    image: {
      src: "/images/projetos/app-financeiro-mobile/dashboard.png",
      alt: "Home screen of the mobile finance app: a card with a greeting, account balance, income and expense totals and, below it, the statement with the latest transactions.",
      width: 306,
      height: 672,
      caption: "Home screen with balance, income, expenses and statement (test data).",
    },
    links: [
      { label: "GitHub", href: "https://github.com/SEU-USUARIO/REPOSITORIO" },
      { label: "Video demo", href: "https://www.youtube.com/" },
    ],
    sections: [
      {
        id: "challenge",
        title: "The challenge",
        paragraphs: [
          "Bringing the finance application to mobile, with persistent authentication, per-user data in Firestore and a dashboard with smooth charts and animations.",
        ],
      },
      {
        id: "contribution",
        title: "My contribution",
        items: [
          "Setting up the repository, the GitHub organization and the main branch protection rules.",
          "Defining the shared types as a contract between the team's workstreams.",
          "Dashboard with data aggregation, charts and animations.",
          "Theme derived from Figma and the project README.",
        ],
      },
      {
        id: "results",
        title: "Results and learnings",
        items: ["[DESCRIBE A RESULT OR LEARNING]"],
      },
    ],
  },
];
