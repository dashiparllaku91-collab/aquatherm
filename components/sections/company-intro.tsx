 "use client";

import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/components/i18n/language-provider";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { siteContent } from "@/lib/content";

export function CompanyIntro() {
  const { language } = useLanguage();
  const image =
    siteContent.images.find((item) => item.local?.includes("03-"))?.local ??
    siteContent.images.find((item) => item.local?.endsWith(".jpg"))?.local;
  const points =
    language === "sq"
      ? [
          "Izolim superior qe ndihmon ne uljen e humbjes se energjise dhe kostove operative.",
          "Rezistence ndaj mjediseve korrozive per jetegjatesi me te larte sherbimi.",
          "Materiale te qendrueshme me ndikim me te ulet mjedisor.",
          "Teknologji bashkimi me nxehtesi per instalim te shpejte dhe te sigurt.",
        ]
      : [
          "Superior insulation that helps reduce energy loss and operating costs.",
          "Resistance to corrosive environments for longer service life.",
          "Sustainable materials with a lower environmental footprint.",
          "Heat-fusion joining technology for fast and secure installation.",
        ];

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
              {language === "sq" ? "Rreth Aquatherm" : "About Aquatherm"}
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              {language === "sq"
                ? "Teknologji te avancuara tubacionesh"
                : "Advanced piping technology"}
            </h2>
            <p className="mt-6 text-lg leading-8 text-zinc-300">
              {language === "sq"
                ? "Inxhinieruar per performance superiore dhe besueshmeri afatgjate, sistemet tona vendosin standarde te reja ne industri me teknologji gjermane dhe certifikime nderkombetare."
                : "Engineered for superior performance and long-term reliability, our systems set new industry standards with German technology and international certifications."}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {points.map((item) => (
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
