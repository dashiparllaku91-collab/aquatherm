import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/ui/product-card";
import { SectionTitle } from "@/components/ui/section-title";
import { categories, getCategory, getProductsByCategory } from "@/lib/content";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const category = getCategory(params.slug);
  if (!category) return {};
  return {
    title: category.title,
    description: category.description,
    alternates: { canonical: `/categories/${category.slug}` },
  };
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = getCategory(params.slug);
  if (!category) notFound();

  const items = getProductsByCategory(category.slug);

  return (
    <section className="bg-[linear-gradient(180deg,#ffffff,#f8fafc)] py-16 transition-colors duration-300 dark:bg-[linear-gradient(180deg,#111113,#18181b)] sm:py-20">
      <Container>
        <div className="rounded-lg border border-zinc-200/80 bg-white/80 p-6 shadow-xl shadow-zinc-950/5 backdrop-blur dark:border-white/10 dark:bg-white/8 dark:shadow-black/20 sm:p-8">
          <SectionTitle
            eyebrow="Category"
            title={category.title}
            description={category.description}
          />
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
