import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/ui/product-card";
import { SearchBar } from "@/components/ui/search-bar";
import { SectionTitle } from "@/components/ui/section-title";
import { catalogueProducts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse Aquatherm MJ pipe systems, PP-R products, industrial fittings, valves, and project solutions.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <section className="bg-[linear-gradient(180deg,#ffffff,#f8fafc)] py-16 transition-colors duration-300 dark:bg-[linear-gradient(180deg,#111113,#18181b)] sm:py-20">
      <Container>
        <div className="rounded-lg border border-zinc-200/80 bg-white/80 p-6 shadow-xl shadow-zinc-950/5 backdrop-blur dark:border-white/10 dark:bg-white/8 dark:shadow-black/20 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle
              eyebrow="Katalogu"
              title="Produktet Aquatherm"
              description="Lista e produkteve kryesore te importuara nga permbajtja ekzistuese dhe e organizuar per perdorim profesional."
            />
            <SearchBar />
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {catalogueProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
