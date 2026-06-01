 "use client";

import { ArrowRight, CheckCircle2, PanelTop } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/components/i18n/language-provider";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { alcaProducts } from "@/lib/content";

export function AlcaSection() {
  const { language } = useLanguage();
  const product = alcaProducts[0];
  const features =
    language === "sq"
      ? product?.features ?? []
      : [
          "For solid wall construction",
          "For dry construction",
          "Mounting frames for WC and basins",
          "Complete accessory range",
        ];

  return (
    <section className="bg-[linear-gradient(180deg,#f7faf7,#ffffff)] py-20 transition-colors duration-300 dark:bg-[linear-gradient(180deg,#151716,#101311)] sm:py-24">
      <Container>
        <div className="grid overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-zinc-950/60 dark:shadow-black/25 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="relative min-h-[420px] overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-zinc-100 p-8 dark:from-emerald-950/25 dark:via-zinc-950 dark:to-zinc-900 sm:p-10">
              <div className="premium-grid absolute inset-0 opacity-40" />
              <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl" />
              <div className="relative flex h-full flex-col justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-700 dark:text-emerald-300">
                    {language === "sq" ? "Brendi ALCA" : "ALCA brand"}
                  </p>
                  <h2 className="mt-5 max-w-xl text-balance text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
                    {language === "sq"
                      ? "Sanitare te integruara per interiere moderne."
                      : "Integrated sanitary systems for modern interiors."}
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-8 text-zinc-600 dark:text-zinc-400">
                    {language === "sq"
                      ? "Produktet ALCA perfaqesojne standardin me te larte ne industrine sanitare, duke ofruar zgjidhje inovative dhe te qendrueshme per cdo nevoje."
                      : "ALCA products represent a high standard in sanitary systems, offering innovative and durable solutions for modern needs."}
                  </p>
                </div>

                <div className="mt-10 flex items-end justify-between gap-6">
                  <div className="relative h-44 w-44 rounded-[1.5rem] border border-emerald-200/70 bg-white/85 p-6 shadow-2xl backdrop-blur dark:border-emerald-300/20 dark:bg-white/10">
                    <div className="grid h-full place-items-center rounded-[1rem] border border-emerald-200/70 dark:border-emerald-300/20">
                      <PanelTop className="h-16 w-16 text-emerald-600 dark:text-emerald-300" />
                    </div>
                  </div>
                  <div className="rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white shadow-lg shadow-emerald-950/15 dark:bg-emerald-300 dark:text-zinc-950">
                    {product?.brand ?? "ALCA"}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col justify-between p-6 sm:p-8 lg:p-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700 dark:text-emerald-300">
                  {language === "sq" ? "Zgjidhje sanitare" : "Sanitary solutions"}
                </p>
                <h3 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {language === "sq"
                    ? product?.title ?? "Pre-wall Installation Systems"
                    : "Pre-wall Installation Systems"}
                </h3>
                <p className="mt-4 text-base leading-8 text-zinc-600 dark:text-zinc-400">
                  {language === "sq"
                    ? product?.description
                    : "Pre-wall installation systems for modern and durable sanitary solutions."}
                </p>
              </div>

              <div className="mt-8 grid gap-3">
                {features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 rounded-[1rem] border border-zinc-200/80 bg-zinc-50 p-4 dark:border-white/10 dark:bg-white/6"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-300" />
                    <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                href="/products"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-emerald-700 dark:bg-emerald-300 dark:text-zinc-950 dark:hover:bg-emerald-200"
              >
                {language === "sq" ? "Shiko zgjidhjet" : "View solutions"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
