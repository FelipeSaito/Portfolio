import { Contact } from "@/components/sections/Contact/Contact";
import { Education } from "@/components/sections/Education/Education";
import { Hero } from "@/components/sections/Hero/Hero";
import { Projects } from "@/components/sections/Projects/Projects";
import { Testimonials } from "@/components/sections/Testimonials/Testimonials";
import type { Locale } from "@/i18n/config";

interface HomePageProps {
  locale: Locale;
}

/** Página inicial, usada por app/(pt)/page.tsx e app/(en)/en/page.tsx. */
export function HomePage({ locale }: HomePageProps) {
  return (
    <>
      <Hero locale={locale} />
      <Projects locale={locale} />
      <Education locale={locale} />
      <Testimonials locale={locale} />
      <Contact locale={locale} />
    </>
  );
}
