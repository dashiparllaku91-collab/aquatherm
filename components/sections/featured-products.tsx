 "use client";

import { useLanguage } from "@/components/i18n/language-provider";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/ui/product-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";
import { catalogueProducts } from "@/lib/content";

export function FeaturedProducts() {
  const { language } = useLanguage();

  return (
    <section className="bg-white py-20 transition-colors duration-300 dark:bg-zinc-950 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionTitle
              eyebrow={language === "sq" ? "Produktet" : "Products"}
              title={
                language === "sq"
                  ? "Sisteme dhe zgjidhje te perzgjedhura"
                  : "Selected systems and solutions"
              }
              description={
                language === "sq"
                  ? "Produktet kryesore te Aquatherm MJ, te organizuara ne nje katalog modern dhe te lehte per eksplorim."
                  : "Aquatherm MJ core products, organized in a modern catalog built for fast exploration."
              }
            />
          </Reveal>
          <Button href="/products" variant="secondary" className="w-fit">
            {language === "sq" ? "Shiko te gjitha produktet" : "View all products"}
          </Button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {catalogueProducts.slice(0, 4).map((product, index) => (
            <Reveal key={product.slug} delay={index * 0.05}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
