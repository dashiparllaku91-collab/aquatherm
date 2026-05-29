import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { getSection, siteContent } from "@/lib/content";

export function CompanyIntro() {
  const about = getSection("about");
  const image =
    siteContent.images.find((item) => item.local?.includes("03-"))?.local ??
    siteContent.images.find((item) => item.local?.endsWith(".jpg"))?.local;

  return (
    <section className="relative overflow-hidden bg-zinc-950 py-20 text-white transition-colors duration-300 dark:bg-[#0d0d10] sm:py-24">
      <div className="premium-grid absolute inset-0 opacity-30" />
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1fr] lg:items-center">
        <Reveal>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-zinc-900 shadow-2xl shadow-black/30">
            {image ? (
              <Image
                src={image}
                alt="Aquatherm pipe technology"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover opacity-95"
              />
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950/35 via-transparent to-emerald-400/10" />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-400">
              Rreth Aquatherm
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              {about?.title ?? "Teknologji te avancuara tubacionesh"}
            </h2>
            <p className="mt-6 text-lg leading-8 text-zinc-300">
              {about?.text[0]}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {(about?.text.slice(1, 5) ?? []).map((item) => (
                <div key={item} className="flex gap-3">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-400" />
                  <p className="text-sm leading-6 text-zinc-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
