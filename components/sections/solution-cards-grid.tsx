"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/i18n/language-provider";
import { Reveal } from "@/components/ui/reveal";
import { solutions } from "@/lib/solutions";

export function SolutionCardsGrid() {
  const { language, t } = useLanguage();

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {solutions.map((solution, index) => {
        return (
          <Reveal key={solution.slug} delay={index * 0.08}>
            <Link
              href={`/solutions/${solution.slug}`}
              className="group relative flex h-full min-h-[660px] overflow-hidden rounded-[1.75rem] border border-zinc-200/80 bg-white shadow-xl shadow-zinc-950/[0.04] transition duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-950/12 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/20"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${solution.accent}`}
              />
              <div className="relative z-10 flex h-full w-full flex-col">
                <div className="relative h-[280px] w-full overflow-hidden border-b border-zinc-200/80 dark:border-white/10">
                  <Image
                    src={solution.image}
                    alt={solution.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/22 via-transparent to-transparent" />
                </div>
                <div className="flex h-[340px] flex-col p-6 sm:p-7">
                  <div className="mb-3 flex items-center justify-between gap-4">
                    <span
                      className={`inline-flex rounded-full bg-gradient-to-r px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-sm ${solution.accent}`}
                    >
                      Solution
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="grid h-full grid-rows-[auto_auto_1fr_auto]">
                    <h3 className="line-clamp-2 min-h-[5.5rem] text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                      {solution.title}
                    </h3>
                    <p className="mt-4 line-clamp-4 min-h-28 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                      {language === "sq"
                        ? solution.descriptionSq
                        : solution.description}
                    </p>
                    <div />
                    <span className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-bold text-white transition group-hover:bg-emerald-500 group-hover:text-zinc-950 dark:bg-white dark:text-zinc-950 dark:group-hover:bg-emerald-300">
                      {t.solutions.learnMore}
                      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
