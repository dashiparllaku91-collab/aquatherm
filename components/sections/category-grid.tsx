import { ArrowRight, Building2, Factory, Home } from "lucide-react";
import Link from "next/link";
import { catalogueProducts, categories } from "@/lib/content";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";

const icons = [Building2, Home, Factory];

export function CategoryGrid() {
  return (
    <section className="bg-zinc-50 py-20 transition-colors duration-300 dark:bg-zinc-900/45 sm:py-24">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Kategorite"
            title="Te organizuara per profesioniste"
            description="Eksploroni sistemet Aquatherm sipas kategorise dhe aplikimit, me te dhena te strukturuara per mirembajtje dhe zgjerim."
          />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => {
            const Icon = icons[index % icons.length];
            const count = catalogueProducts.filter(
              (product) => product.category === category.title,
            ).length;
            return (
              <Reveal key={category.slug} delay={index * 0.06}>
                <Card className="p-6">
                  <Icon className="h-9 w-9 text-emerald-600" />
                  <h3 className="mt-5 text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                    {category.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {category.description}
                  </p>
                  <Link
                    href={`/categories/${category.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-emerald-700"
                  >
                    {count} produkte
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
