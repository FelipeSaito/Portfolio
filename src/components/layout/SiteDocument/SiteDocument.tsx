import type { ReactNode } from "react";
import { fontVariables } from "@/app/fonts";
import { Footer } from "@/components/layout/Footer/Footer";
import { Header } from "@/components/layout/Header/Header";
import { Hyperspace } from "@/components/ui/Hyperspace/Hyperspace";
import { ScrollRocket } from "@/components/ui/ScrollRocket/ScrollRocket";
import { SecretCodeCard } from "@/components/ui/SecretCodeCard/SecretCodeCard";
import { Starfield } from "@/components/ui/Starfield/Starfield";
import { htmlLang, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import "@/app/globals.scss";

interface SiteDocumentProps {
  locale: Locale;
  children: ReactNode;
}

/**
 * Estrutura HTML comum aos dois idiomas. Cada layout raiz
 * (app/(pt)/layout.tsx e app/(en)/en/layout.tsx) só escolhe o idioma.
 */
export function SiteDocument({ locale, children }: SiteDocumentProps) {
  const dict = getDictionary(locale);

  return (
    <html lang={htmlLang[locale]} className={fontVariables}>
      <body>
        <a href="#conteudo" className="skip-link">
          {dict.meta.skipLink}
        </a>
        <div className="page">
          <Starfield />
          <Header locale={locale} />
          <main id="conteudo" className="page__main">
            {children}
          </main>
          <Footer locale={locale} />
        </div>
        <ScrollRocket />
        <SecretCodeCard locale={locale} />
        <Hyperspace locale={locale} />
      </body>
    </html>
  );
}