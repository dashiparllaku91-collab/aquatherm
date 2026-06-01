import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ImageIcon,
  Layers3,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getSolution, solutions } from "@/lib/solutions";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};

  return {
    title: solution.title,
    description: solution.description,
    alternates: { canonical: `/solutions/${solution.slug}` },
    openGraph: {
      title: solution.title,
      description: solution.description,
      images: [solution.image],
    },
  };
}

export default async function SolutionDetailPage({ params }: Props) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  return (
    <section className="bg-[linear-gradient(180deg,#ffffff,#f5f7f3)] py-12 transition-colors duration-300 dark:bg-[linear-gradient(180deg,#111113,#18181b)] sm:py-16">
      <Container>
        <Link
          href="/solutions"
          className="inline-flex items-center gap-2 text-sm font-bold text-zinc-600 hover:text-emerald-700 dark:text-zinc-400 dark:hover:text-emerald-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to solutions
        </Link>

        <div className="mt-8 overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white shadow-2xl shadow-zinc-950/7 dark:border-white/10 dark:bg-zinc-900/70 dark:shadow-black/25">
          <div className="grid gap-0 lg:grid-cols-[0.92fr_1.08fr]">
            <div className="relative min-h-[360px] bg-zinc-100 dark:bg-zinc-950">
              <Image
                src={solution.image}
                alt={solution.title}
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            </div>
            <div className="p-6 sm:p-8 lg:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-700 dark:text-emerald-300">
                Featured Solution
              </p>
              <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl">
                {solution.title}
              </h1>
              <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                {solution.summary}
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {solution.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white/70 p-4 dark:border-white/10 dark:bg-white/8"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                      {highlight}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact">Request consultation</Button>
                <a
                  href={solution.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-bold text-zinc-800 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:text-emerald-700 hover:shadow-md dark:border-white/10 dark:bg-white/8 dark:text-zinc-100 dark:hover:border-emerald-300/30 dark:hover:text-emerald-300"
                >
                  Official product page
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {solution.sections.map((section) => (
            <article
              key={section.title}
              className="rounded-[1.5rem] border border-zinc-200/80 bg-white p-6 shadow-lg shadow-zinc-950/[0.03] dark:border-white/10 dark:bg-white/[0.06]"
            >
              <h2 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
                {section.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                {section.text}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-zinc-200/80 bg-white p-5 shadow-lg shadow-zinc-950/[0.03] dark:border-white/10 dark:bg-white/[0.06] sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-300/10 dark:text-emerald-300">
                <Layers3 className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700 dark:text-emerald-300">
                  Applications
                </p>
                <h2 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
                  Where it fits
                </h2>
              </div>
            </div>
            <div className="mt-6 grid gap-3">
              {solution.applications.map((application) => (
                <article
                  key={application.title}
                  className="rounded-2xl border border-zinc-200/80 bg-zinc-50 p-4 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <h3 className="font-semibold text-zinc-950 dark:text-zinc-50">
                    {application.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {application.text}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="grid gap-5">
            <div className="rounded-[2rem] border border-zinc-200/80 bg-white p-5 dark:border-white/10 dark:bg-white/[0.06] sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-zinc-950 text-white dark:bg-white dark:text-zinc-950">
                  <BookOpen className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700 dark:text-emerald-300">
                    Resources
                  </p>
                  <h2 className="text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
                    Support material
                  </h2>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {solution.resources.map((resource) => (
                  <span
                    key={resource}
                    className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-bold text-zinc-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-zinc-300"
                  >
                    {resource}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-zinc-200/80 bg-white p-5 dark:border-white/10 dark:bg-white/[0.06] sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700 dark:text-emerald-300">
                Case studies
              </p>
              <div className="mt-4 grid gap-2">
                {solution.caseStudies.map((caseStudy) => (
                  <p
                    key={caseStudy}
                    className="rounded-2xl bg-zinc-50 px-4 py-3 text-sm font-semibold text-zinc-700 dark:bg-white/[0.04] dark:text-zinc-300"
                  >
                    {caseStudy}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-[2rem] border border-zinc-200/80 bg-white p-5 dark:border-white/10 dark:bg-white/[0.06] sm:p-7">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-700 dark:text-emerald-300">
                Gallery
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-zinc-950 dark:text-zinc-50">
                Prepared for future image sets
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-zinc-500 dark:text-zinc-400">
              The gallery layout is ready for project photos, technical
              diagrams and installation details as content expands.
            </p>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {solution.gallery.map((image, index) => (
              <div
                key={`${image}-${index}`}
                className="relative aspect-[1.5] overflow-hidden rounded-[1.25rem] bg-zinc-100 dark:bg-zinc-900"
              >
                <Image
                  src={image}
                  alt={`${solution.title} gallery ${index + 1}`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-zinc-950 shadow-lg backdrop-blur">
                  <ImageIcon className="h-4 w-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
