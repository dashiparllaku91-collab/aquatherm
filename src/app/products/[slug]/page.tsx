import { ArrowLeft, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/ui/product-card";
import { catalogueProducts, getProduct, products } from "@/lib/content";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const product = getProduct(params.slug);
  if (!product) return {};

  return {
    title: product.title,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.title,
      description: product.description,
      images: product.image ? [product.image] : undefined,
    },
  };
}

export default function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const related = catalogueProducts
    .filter((item) => item.slug !== product.slug)
    .slice(0, 3);

  const specs = product.specs.length
    ? product.specs
    : [
        "Cilesi gjermane",
        "Garanci 15 vjecare",
        "Instalim profesional",
        "Perdorim rezidencial dhe industrial",
      ];

  return (
    <section className="bg-[linear-gradient(180deg,#ffffff,#f8fafc)] py-12 transition-colors duration-300 dark:bg-[linear-gradient(180deg,#111113,#18181b)] sm:py-16">
      <Container>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-sm font-bold text-zinc-600 hover:text-emerald-700 dark:text-zinc-400 dark:hover:text-emerald-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Kthehu te produktet
        </Link>
        <div className="mt-8 grid gap-10 rounded-lg border border-zinc-200/80 bg-white p-5 shadow-2xl shadow-zinc-950/7 dark:border-white/10 dark:bg-zinc-900/70 dark:shadow-black/25 sm:p-8 lg:grid-cols-[0.95fr_1fr] lg:items-start">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-gradient-to-br from-zinc-100 to-emerald-50 shadow-xl shadow-zinc-950/10 dark:from-zinc-900 dark:to-zinc-800 dark:shadow-black/20">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.title}
                fill
                priority
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover"
              />
            ) : null}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-600">
              {product.category}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl">
              {product.title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              {product.description}
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {specs.map((spec) => (
                <div
                  key={spec}
                  className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white/70 p-4 dark:border-white/10 dark:bg-white/8"
                >
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                    {spec}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Kerko oferte</Button>
              <Button href="/services" variant="secondary">
                Shiko sherbimet
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-zinc-200 pt-12 dark:border-white/10">
          <h2 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
            Zgjidhje te ngjashme
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
