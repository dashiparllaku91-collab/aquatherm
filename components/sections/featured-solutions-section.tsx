"use client";

import { useLanguage } from "@/components/i18n/language-provider";
import { SolutionCardsGrid } from "@/components/sections/solution-cards-grid";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function FeaturedSolutionsSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#f5f7f3] py-16 transition-colors duration-300 dark:bg-[#0f1110] sm:py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(16,185,129,0.16),transparent_30%),radial-gradient(circle_at_85%_15%,rgba(14,165,233,0.12),transparent_28%)]" />
      <Container className="relative">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-700 dark:text-emerald-300">
              {t.solutions.eyebrow}
            </p>
            <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl lg:text-6xl">
              {t.solutions.title}
            </h2>
            <p className="mt-5 text-pretty text-base leading-7 text-zinc-600 dark:text-zinc-400 sm:text-lg">
              {t.solutions.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 lg:mt-14">
          <SolutionCardsGrid />
        </div>
      </Container>
    </section>
  );
}
