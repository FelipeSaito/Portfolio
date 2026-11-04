import type { Metadata } from "next";
import { SiteDocument } from "@/components/layout/SiteDocument/SiteDocument";
import { getLayoutMetadata, siteViewport } from "@/i18n/metadata";

// Layout raiz da versão em inglês (/en e /en/projects/...).

export const metadata: Metadata = getLayoutMetadata("en");
export const viewport = siteViewport;

export default function EnglishLayout({ children }: LayoutProps<"/en">) {
  return <SiteDocument locale="en">{children}</SiteDocument>;
}
