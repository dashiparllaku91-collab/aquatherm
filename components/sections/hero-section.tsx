import { ArrowRight, BadgeCheck, Phone } from "lucide-react";
import { HeroCarousel } from "@/components/sections/hero-carousel";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { siteContent } from "@/lib/content";
import { getPrimaryPhone } from "@/services/contact";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,#ecfdf5,transparent_38%),linear-gradient(180deg,#ffffff,#f8fafc)] transition-colors duration-300 dark:bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.13),transparent_35%),linear-gradient(180deg,#111113,#18181b)]">
      <div className="premium-grid absolute inset-0 opacity-35" />
      <Container className="relative grid min-h-[calc(100vh-5rem)] items-center gap-12 py-14 lg:grid-cols-[1fr_0.92fr] lg:py-20">
        <Reveal>
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200">
              <BadgeCheck className="h-4 w-4" />
              Distributor dhe perfaqesues zyrtar ne Shqiperi
            </div>
            <h1 className="mt-7 max-w-4xl text-balance text-5xl font-semibold tracking-tight text-zinc-950 sm:text-6xl lg:text-7xl dark:text-zinc-50">
              {siteContent.site.tagline}
            </h1>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Inxhinieruar per performance superiore dhe besueshmeri afatgjate.
              Sisteme tubacionesh me teknologji gjermane per ndertim, industri,
              ngrohje dhe ftohje.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/products">
                Shiko produktet
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href={`tel:${getPrimaryPhone()}`} variant="secondary">
                <Phone className="h-4 w-4" />
                Konsultim me telefon
              </Button>
            </div>
            <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 rounded-lg border border-zinc-200/80 bg-white/70 p-3 shadow-xl shadow-zinc-950/5 backdrop-blur dark:border-white/10 dark:bg-white/8 dark:shadow-black/20">
              {siteContent.stats.map((stat) => (
                <div key={stat.label} className="rounded-md p-3">
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                    {stat.label}
                  </dt>
                  <dd className="mt-2 text-3xl font-semibold text-zinc-950 dark:text-zinc-50">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-zinc-100 shadow-2xl shadow-zinc-950/15 dark:bg-zinc-900 dark:shadow-black/30 lg:aspect-[5/6]">
              <HeroCarousel />
              <div className="absolute bottom-6 left-6 right-6 rounded-lg bg-white/92 p-5 shadow-xl backdrop-blur dark:bg-zinc-950/78 dark:shadow-black/30">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-600">
                  15 vite garanci
                </p>
                <p className="mt-2 text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                  Cilesi gjermane per projekte serioze.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
