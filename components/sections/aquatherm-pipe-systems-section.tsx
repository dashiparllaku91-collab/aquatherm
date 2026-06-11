"use client";

import Image from "next/image";
import aquathermBlue from "@/src/app/aquathermblue.jpg";
import { useLanguage } from "@/components/i18n/language-provider";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function AquathermPipeSystemsSection() {
  const { t } = useLanguage();
  const pipeSystems = t.pipeSystems;

  return (
    <section className="bg-[radial-gradient(circle_at_top_left,#d1fae5,transparent_34%),linear-gradient(180deg,#f8fafc,#ffffff)] py-20 transition-colors duration-300 dark:bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.16),transparent_32%),linear-gradient(180deg,#18181b,#09090b)] sm:py-24">
      <Container>
        <Reveal>
          <article className="overflow-hidden rounded-lg border border-emerald-200/70 bg-white shadow-2xl shadow-emerald-950/10 dark:border-white/10 dark:bg-zinc-950 dark:shadow-black/35">
            <div className="bg-zinc-950 px-6 pt-5 text-white sm:px-9 sm:pt-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">
                {pipeSystems.eyebrow}
              </p>
              <h2 className="mt-2 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                {pipeSystems.heroTitle}
              </h2>
              <div className="relative -mx-6 mt-5 h-44 overflow-hidden bg-zinc-950 sm:-mx-9 sm:h-56 lg:h-96">
                <Image
                  src={aquathermBlue}
                  alt={pipeSystems.imageAlt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1280px) 1216px, (min-width: 1024px) 94vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="grid gap-10 bg-white p-6 text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50 sm:p-9 lg:grid-cols-2 lg:gap-14">
              <div>
                <h3 className="text-base font-extrabold uppercase tracking-tight">
                  {pipeSystems.introTitle}
                </h3>
                <div className="mt-5 space-y-4 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
                  {pipeSystems.introParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-base font-extrabold uppercase tracking-tight">
                  {pipeSystems.detailsTitle}
                </h3>
                <div className="mt-5 space-y-5">
                  {pipeSystems.details.map((detail) => (
                    <section key={detail.title}>
                      <h4 className="text-sm font-extrabold text-zinc-950 dark:text-white">
                        {detail.title}
                      </h4>
                      <div className="mt-2 space-y-3 text-sm leading-6 text-zinc-700 dark:text-zinc-300">
                        {detail.body.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </Container>
    </section>
  );
}
