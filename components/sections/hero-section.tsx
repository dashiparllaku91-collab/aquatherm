"use client";

import { ArrowRight, Phone } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { HeroCarousel } from "@/components/sections/hero-carousel";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { siteContent } from "@/lib/content";
import { getPrimaryPhone } from "@/services/contact";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,#ecfdf5,transparent_38%),linear-gradient(180deg,#ffffff,#f8fafc)] transition-colors duration-300 dark:bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.13),transparent_35%),linear-gradient(180deg,#111113,#18181b)]">
      <div className="premium-grid absolute inset-0 opacity-35" />
      <Container className="relative grid gap-6 py-5 lg:min-h-[calc(65vh-5rem)] lg:grid-cols-[1fr_0.92fr] lg:items-stretch lg:gap-8 lg:py-12">
        <Reveal>
          <div className="flex min-h-[280px] flex-col justify-between lg:h-full lg:min-h-0">
            <div>
              <h1 className="mt-2 max-w-4xl text-balance text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.75rem] dark:text-zinc-50">
                {t.hero.title}
              </h1>
              <p className="mt-4 max-w-2xl text-pretty text-base leading-7 text-zinc-600 dark:text-zinc-400 sm:text-lg">
                {t.hero.description}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button href="/products">
                  {t.hero.productsCta}
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button href={`tel:${getPrimaryPhone()}`} variant="secondary">
                  <Phone className="h-4 w-4" />
                  {t.hero.phoneCta}
                </Button>
              </div>
            </div>
            <dl className="mt-6 grid max-w-xl grid-cols-3 gap-3 rounded-lg border border-zinc-200/80 bg-white/70 p-2.5 shadow-xl shadow-zinc-950/5 backdrop-blur dark:border-white/10 dark:bg-white/8 dark:shadow-black/20">
              {siteContent.stats.map((stat) => (
                <div key={stat.label} className="rounded-md p-2.5">
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                    {t.hero.stats[stat.label as keyof typeof t.hero.stats] ??
                      stat.label}
                  </dt>
                  <dd className="mt-1.5 text-2xl font-semibold text-zinc-950 dark:text-zinc-50 sm:text-3xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative lg:h-full">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-zinc-100 shadow-2xl shadow-zinc-950/15 dark:bg-zinc-900 dark:shadow-black/30 lg:h-full lg:aspect-auto">
              <HeroCarousel />
              <div className="absolute bottom-6 left-6 right-6 rounded-lg bg-white/92 p-5 shadow-xl backdrop-blur dark:bg-zinc-950/78 dark:shadow-black/30">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">
                  {t.hero.warranty}
                </p>
                <p className="mt-2 text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                  {t.hero.quality}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
