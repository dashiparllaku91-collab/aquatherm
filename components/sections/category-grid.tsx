import {
  ArrowRight,
  Building2,
  Factory,
  Gauge,
  Home,
  Layers3,
  SlidersHorizontal,
  Workflow,
} from "lucide-react";
import Link from "next/link";
import { catalogueProducts, categories } from "@/lib/content";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

const icons = [Building2, Home, Factory];
const productIcons = [Gauge, Workflow, SlidersHorizontal, Layers3];

export function CategoryGrid() {
  const primaryCategory = categories[0];
  const categoryProducts = primaryCategory
    ? catalogueProducts.filter(
        (product) => product.category === primaryCategory.title,
      )
    : catalogueProducts;

  return (
    <section className="bg-zinc-50 py-20 transition-colors duration-300 dark:bg-zinc-900/45 sm:py-24">
      <Container>
        <div className="overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-zinc-950/60 dark:shadow-black/25">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <div className="relative h-full min-h-[360px] overflow-hidden bg-zinc-950 p-8 text-white sm:p-10">
                <div className="premium-grid absolute inset-0 opacity-25" />
                <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
                <div className="relative flex h-full flex-col justify-between gap-10">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-300">
                      Kategorite
                    </p>
                    <h2 className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                      Nje hyrje e thjeshte per sistemet kryesore.
                    </h2>
                    <p className="mt-5 max-w-xl text-base leading-8 text-zinc-300">
                      Eksploroni familjet e produkteve sipas menyres se
                      perdorimit, jo sipas nje liste te ngurte katalogu.
                    </p>
                  </div>

                  {primaryCategory ? (
                    <Link
                      href={`/categories/${primaryCategory.slug}`}
                      className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-zinc-950 transition hover:-translate-y-0.5 hover:bg-zinc-100"
                    >
                      Hap kategorine
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : null}
                </div>
              </div>
            </Reveal>

            <div className="p-5 sm:p-7 lg:p-8">
              {categories.map((category, index) => {
                const Icon = icons[index % icons.length];
                return (
                  <Reveal key={category.slug} delay={index * 0.04}>
                    <div className="flex flex-col gap-4 rounded-[1.25rem] bg-zinc-50 p-5 dark:bg-white/6 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex gap-4">
                        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-emerald-700 shadow-sm dark:bg-zinc-950 dark:text-emerald-300">
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                            {category.title}
                          </h3>
                          <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                            {category.description}
                          </p>
                        </div>
                      </div>
                      <div className="text-sm font-bold text-emerald-700 dark:text-emerald-300">
                        {categoryProducts.length} produkte
                      </div>
                    </div>
                  </Reveal>
                );
              })}

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {categoryProducts.map((product, index) => {
                  const Icon = productIcons[index % productIcons.length];
                  return (
                    <Reveal key={product.slug} delay={0.08 + index * 0.04}>
                      <Link
                        href={`/products/${product.slug}`}
                        className="group flex items-center gap-3 rounded-[1rem] border border-zinc-200/80 bg-white p-4 transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-lg dark:border-white/10 dark:bg-zinc-900/70 dark:hover:border-emerald-400/30"
                      >
                        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                          {product.title}
                        </span>
                        <ArrowRight className="ml-auto h-4 w-4 text-zinc-400 transition group-hover:translate-x-1 group-hover:text-emerald-600" />
                      </Link>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
