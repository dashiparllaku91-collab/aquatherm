"use client";

import { ArrowRight, Play } from "lucide-react";
import { useRef } from "react";
import { useInView } from "framer-motion";
import Link from "next/link";
import { useLanguage } from "@/components/i18n/language-provider";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function VideoShowcaseSection() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { amount: 0.55 });

  const videoSrc = isInView
    ? "https://www.youtube-nocookie.com/embed/__lRf7AcVw8?autoplay=1&mute=1&rel=0&modestbranding=1&playsinline=1"
    : "https://www.youtube-nocookie.com/embed/__lRf7AcVw8?rel=0&modestbranding=1";

  return (
    <section
      ref={sectionRef}
      className="bg-white py-16 transition-colors duration-300 dark:bg-zinc-950 sm:py-20 lg:py-28"
    >
      <Container>
        <div className="grid gap-8 overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-zinc-950 p-5 text-white shadow-2xl shadow-zinc-950/10 dark:border-white/10 dark:bg-[#111411] sm:p-7 lg:grid-cols-[0.78fr_1.22fr] lg:items-center lg:p-8">
          <Reveal>
            <div className="p-1 sm:p-3 lg:p-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-emerald-200">
                <Play className="h-3.5 w-3.5" />
                {t.video.eyebrow}
              </div>
              <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                {t.video.title}
              </h2>
              <p className="mt-5 text-base leading-7 text-zinc-300">
                {t.video.description}
              </p>
              <Link
                href="/solutions"
                className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-emerald-300 px-5 py-3 text-sm font-bold text-zinc-950 transition hover:-translate-y-0.5 hover:bg-emerald-200"
              >
                {t.video.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="relative aspect-video overflow-hidden rounded-[1.5rem] bg-black shadow-2xl shadow-black/35">
              <iframe
                src={videoSrc}
                title="Aquatherm video showcase"
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
