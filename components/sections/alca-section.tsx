import { ArrowRight, PanelTop, Sparkles } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";
import { alcaProducts } from "@/lib/content";

export function AlcaSection() {
  return (
    <section className="bg-[linear-gradient(180deg,#f8fafc,#ffffff)] py-20 transition-colors duration-300 dark:bg-[linear-gradient(180deg,#18181b,#111113)] sm:py-24">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Brendi ALCA"
            title="Cilesi e Larte Sanitare"
            description="Produktet ALCA perfaqesojne standardin me te larte ne industrine sanitare, duke ofruar zgjidhje inovative dhe te qendrueshme per cdo nevoje."
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {alcaProducts.map((product, index) => (
            <Reveal key={product.slug} delay={index * 0.06}>
              <article className="group overflow-hidden rounded-lg border border-zinc-200/80 bg-white shadow-[0_18px_60px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-[0_24px_70px_rgba(15,23,42,0.11)] dark:border-white/10 dark:bg-zinc-900/70 dark:shadow-black/20 dark:hover:border-sky-400/30">
                <div className="relative grid aspect-[4/3] place-items-center overflow-hidden bg-gradient-to-br from-sky-50 to-blue-100 dark:from-sky-950/35 dark:to-zinc-900">
                  <div className="premium-grid absolute inset-0 opacity-40" />
                  <div className="relative h-36 w-36 rounded-lg border-2 border-sky-500/70 bg-white/80 p-5 shadow-2xl transition duration-500 group-hover:scale-105 group-hover:rotate-2 dark:border-sky-300/40 dark:bg-white/10">
                    <div className="grid h-full place-items-center rounded-md border border-sky-200 dark:border-sky-300/20">
                      <PanelTop className="h-12 w-12 text-sky-600 dark:text-sky-300" />
                    </div>
                  </div>
                  <div className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-sky-700 shadow-sm backdrop-blur dark:bg-zinc-950/80 dark:text-sky-300">
                    {product.brand}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold tracking-tight text-zinc-950 transition group-hover:text-sky-700 dark:text-zinc-50 dark:group-hover:text-sky-300">
                    {product.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {product.description}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex gap-2">
                        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/products"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-sky-700 dark:text-sky-300"
                  >
                    Detaje
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
