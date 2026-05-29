import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/ui/product-card";
import { SearchBar } from "@/components/ui/search-bar";
import { SectionTitle } from "@/components/ui/section-title";
import { getSearchResults } from "@/lib/content";

export const metadata: Metadata = {
  title: "Search",
  description: "Search Aquatherm MJ products and solutions.",
  alternates: { canonical: "/search" },
};

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const query = searchParams.q ?? "";
  const results = getSearchResults(query);

  return (
    <section className="bg-[linear-gradient(180deg,#ffffff,#f8fafc)] py-16 transition-colors duration-300 dark:bg-[linear-gradient(180deg,#111113,#18181b)] sm:py-20">
      <Container>
        <div className="rounded-lg border border-zinc-200/80 bg-white/80 p-6 shadow-xl shadow-zinc-950/5 backdrop-blur dark:border-white/10 dark:bg-white/8 dark:shadow-black/20 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionTitle
              eyebrow="Kerkim"
              title={query ? `Rezultate per "${query}"` : "Kerko ne katalog"}
              description={
                query
                  ? `${results.length} produkte dhe zgjidhje te gjetura.`
                  : "Gjeni shpejt produkte, aplikime dhe kategori."
              }
            />
            <SearchBar initialQuery={query} />
          </div>
        </div>
        {query && results.length === 0 ? (
          <div className="mt-10 rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-10 text-center dark:border-white/15 dark:bg-zinc-900">
            <h2 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50">
              Nuk u gjet asnje rezultat
            </h2>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              Provoni nje emer produkti, sherbimi ose aplikimi tjeter.
            </p>
          </div>
        ) : null}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {results.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
