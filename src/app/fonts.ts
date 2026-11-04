import { JetBrains_Mono, Outfit } from "next/font/google";

// Fontes carregadas uma única vez e compartilhadas pelos layouts
// em português e em inglês (e pela página 404).

export const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const fontVariables = `${outfit.variable} ${jetbrainsMono.variable}`;
