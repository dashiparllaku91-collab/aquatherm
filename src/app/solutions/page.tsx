import type { Metadata } from "next";
import { SolutionCardsGrid } from "@/components/sections/solution-cards-grid";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Product Solutions",
  description:
    "Featured Aquatherm product solutions, services, pipe systems, fittings and accessories.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <section className="bg-[linear-gradient(180deg,#ffffff,#f5f7f3)] py-14 transition-colors duration-300 dark:bg-[linear-gradient(180deg,#111113,#18181b)] sm:py-20">
      <Container>
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-700 dark:text-emerald-300">
            Product Solutions
          </p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            Featured Solutions
          </h1>
          <p className="mt-5 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Explore our premium piping systems and services through internal
            detail pages prepared for future documentation, galleries and
            specification content.
          </p>
        </div>

        <div className="mt-10">
          <SolutionCardsGrid />
        </div>
      </Container>
    </section>
  );
}
