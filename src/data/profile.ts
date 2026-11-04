import type { Profile } from "@/types";

// Dados pessoais que são iguais nos dois idiomas.
// TODO: troque os valores de exemplo pelos seus dados reais.
export const profile: Profile = {
  name: "Felipe Saito",
  firstName: "Felipe",
  lastName: "Saito",
  url: "https://felipesaito.dev", // [SEU DOMÍNIO]
  email: "felipeyukiosaito@gmail.com", // [SEU EMAIL]
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/felipeyukiosaito/", icon: "linkedin" },
    { label: "GitHub", href: "https://github.com/FelipeSaito", icon: "github" },
    { label: "Instagram", href: "https://www.instagram.com/felipe_yuk1o", icon: "instagram" },
  ],
};
