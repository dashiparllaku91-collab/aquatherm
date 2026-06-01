 "use client";

import {
  ArrowUpRight,
  Gauge,
  Settings2,
  SlidersHorizontal,
  Workflow,
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/components/i18n/language-provider";
import type { Product } from "@/types/content";
import { Card } from "@/components/ui/card";
import { getLocalizedProduct } from "@/lib/localized-content";

function ProductIcon({ slug }: { slug: string }) {
  const icons = {
    "sisteme-tubacionesh-pp-r": Gauge,
    "rakorderi-industriale": Workflow,
    "valvola-kontrolli": SlidersHorizontal,
    "sisteme-speciale": Settings2,
  };
  const Icon = icons[slug as keyof typeof icons] ?? Gauge;

  return (
    <div className="relative grid aspect-[4/3] place-items-center overflow-hidden bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.22),transparent_34%),linear-gradient(135deg,#f8fafc,#ecfdf5)] transition-colors dark:bg-[radial-gradient(circle_at_30%_20%,rgba(16,185,129,0.2),transparent_34%),linear-gradient(135deg,#18181b,#0f172a)]">
      <div className="premium-grid absolute inset-0 opacity-50" />
      <div className="absolute h-28 w-28 rounded-full bg-emerald-500/10 blur-2xl" />
      <div className="relative grid h-20 w-20 place-items-center rounded-2xl border border-white/70 bg-white/80 text-emerald-700 shadow-xl shadow-emerald-950/10 backdrop-blur transition duration-500 group-hover:scale-105 group-hover:rotate-3 dark:border-white/10 dark:bg-white/10 dark:text-emerald-300">
        <Icon className="h-9 w-9" />
      </div>
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { language } = useLanguage();
  const localizedProduct = getLocalizedProduct(language, product);

  return (
    <Card className="group overflow-hidden">
      <Link href={`/products/${localizedProduct.slug}`} className="block">
        <div className="relative">
          <ProductIcon slug={localizedProduct.slug} />
          <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-emerald-700 shadow-sm backdrop-blur">
            {localizedProduct.category}
          </div>
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              {localizedProduct.title}
            </h3>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-600" />
          </div>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            {localizedProduct.description}
          </p>
        </div>
      </Link>
    </Card>
  );
}
