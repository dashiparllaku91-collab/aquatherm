 "use client";

import { Leaf, Settings, ShieldCheck, Zap } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";
import { features } from "@/lib/content";
import { getLocalizedFeature } from "@/lib/localized-content";
import { cn } from "@/utils/cn";

const iconMap = {
  zap: Zap,
  shield: ShieldCheck,
  leaf: Leaf,
  settings: Settings,
};

const accentMap = {
  emerald:
    "from-emerald-400 to-emerald-600 text-emerald-700 dark:text-emerald-300",
  sky: "from-sky-400 to-sky-600 text-sky-700 dark:text-sky-300",
  violet: "from-violet-400 to-violet-600 text-violet-700 dark:text-violet-300",
};

export function FeaturesSection() {
  const { language } = useLanguage();

  return (
    <section className="bg-white py-20 transition-colors duration-300 dark:bg-zinc-950 sm:py-24">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow={language === "sq" ? "Performance" : "Performance"}
            title={
              language === "sq"
                ? "Teknologji te avancuara tubacionesh"
                : "Advanced piping technology"
            }
            description={
              language === "sq"
                ? "Avantazhet kryesore te sistemeve Aquatherm per performance, qendrueshmeri dhe instalim profesional."
                : "The key advantages of Aquatherm systems for performance, long-term durability and professional installation."
            }
            align="center"
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const localizedFeature = getLocalizedFeature(language, feature);
            const Icon = iconMap[localizedFeature.icon];
            return (
              <Reveal key={localizedFeature.title} delay={index * 0.06}>
                <article className="group h-full rounded-lg border border-zinc-200/80 bg-white p-6 shadow-[0_18px_60px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-[0_24px_70px_rgba(15,23,42,0.11)] dark:border-white/10 dark:bg-zinc-900/65 dark:shadow-black/20 dark:hover:border-emerald-400/30">
                  <div className="relative mb-6 w-fit">
                    <div
                      className={cn(
                        "grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition duration-300 group-hover:rotate-6 group-hover:scale-105",
                        accentMap[feature.accent],
                      )}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <div className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-emerald-300/70 ring-4 ring-emerald-100 dark:bg-emerald-400/70 dark:ring-emerald-400/10" />
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {localizedFeature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {localizedFeature.description}
                  </p>
                  <p className="mt-5 text-sm font-bold text-emerald-700 dark:text-emerald-300">
                    {localizedFeature.metric}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
