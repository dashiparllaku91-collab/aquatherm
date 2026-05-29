import { ArrowRight, CheckCircle2, PanelTop } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { alcaProducts } from "@/lib/content";

export function AlcaSection() {
  const product = alcaProducts[0];

  return (
    <section className="bg-[linear-gradient(180deg,#f8fafc,#ffffff)] py-20 transition-colors duration-300 dark:bg-[linear-gradient(180deg,#18181b,#111113)] sm:py-24">
      <Container>
        <div className="grid overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-zinc-950/60 dark:shadow-black/25 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal>
            <div className="relative min-h-[420px] overflow-hidden bg-gradient-to-br from-sky-50 via-white to-blue-100 p-8 dark:from-sky-950/35 dark:via-zinc-950 dark:to-zinc-900 sm:p-10">
              <div className="premium-grid absolute inset-0 opacity-40" />
              <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl" />
              <div className="relative flex h-full flex-col justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-sky-700 dark:text-sky-300">
                    Brendi ALCA
                  </p>
                  <h2 className="mt-5 max-w-xl text-balance text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
                    Sanitare te integruara per interiere moderne.
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-8 text-zinc-600 dark:text-zinc-400">
                    Produktet ALCA perfaqesojne standardin me te larte ne
                    industrine sanitare, duke ofruar zgjidhje inovative dhe te
                    qendrueshme per cdo nevoje.
                  </p>
                </div>

                <div className="mt-10 flex items-end justify-between gap-6">
                  <div className="relative h-44 w-44 rounded-[1.5rem] border border-sky-200 bg-white/80 p-6 shadow-2xl backdrop-blur dark:border-sky-300/20 dark:bg-white/10">
                    <div className="grid h-full place-items-center rounded-[1rem] border border-sky-200 dark:border-sky-300/20">
                      <PanelTop className="h-16 w-16 text-sky-600 dark:text-sky-300" />
                    </div>
                  </div>
                  <div className="rounded-full bg-zinc-950 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white dark:bg-white dark:text-zinc-950">
                    {product?.brand ?? "ALCA"}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col justify-between p-6 sm:p-8 lg:p-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-sky-700 dark:text-sky-300">
                  Zgjidhje sanitare
                </p>
                <h3 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {product?.title ?? "Pre-wall Installation Systems"}
                </h3>
                <p className="mt-4 text-base leading-8 text-zinc-600 dark:text-zinc-400">
                  {product?.description}
                </p>
              </div>

              <div className="mt-8 grid gap-3">
                {product?.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 rounded-[1rem] border border-zinc-200/80 bg-zinc-50 p-4 dark:border-white/10 dark:bg-white/6"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-sky-600 dark:text-sky-300" />
                    <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                href="/products"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-sky-600 px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-sky-700 dark:bg-sky-300 dark:text-zinc-950 dark:hover:bg-sky-200"
              >
                Shiko zgjidhjet
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
