import type { Metadata } from "next";
import { SiteDocument } from "@/components/layout/SiteDocument/SiteDocument";
import { getLayoutMetadata, siteViewport } from "@/i18n/metadata";

// Layout raiz da versão em português (/ e /projetos/...).
// A pasta "(pt)" entre parênteses é um route group: não aparece na URL.

export const metadata: Metadata = getLayoutMetadata("pt");
export const viewport = siteViewport;

export default function PortugueseLayout({ children }: LayoutProps<"/">) {
  return <SiteDocument locale="pt">{children}</SiteDocument>;
}
