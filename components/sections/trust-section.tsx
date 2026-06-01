 "use client";

import Image from "next/image";
import { useLanguage } from "@/components/i18n/language-provider";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { partners } from "@/lib/content";

export function TrustSection() {
  const { language } = useLanguage();
  const marqueePartners = [...partners, ...partners];

  return (
    <section className="border-y border-zinc-200 bg-white py-12 transition-colors duration-300 dark:border-white/10 dark:bg-zinc-950">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-8">
            <div className="max-w-md">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-600">
                {language === "sq" ? "Rrjet i besuar" : "Trusted network"}
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                {language === "sq"
                  ? "Partneret tane nderkombetare"
                  : "Our international partners"}
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                {language === "sq"
                  ? "Brende dhe teknologji te zgjedhura per projekte profesionale ne Shqiperi."
                  : "Selected brands and technologies for professional projects in Albania."}
              </p>
            </div>
            <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
              <div className="marquee-track flex w-max gap-3 hover:[animation-play-state:paused]">
                {marqueePartners.map((partner, index) => (
                  <a
                    key={`${partner.name}-${index}`}
                    href={partner.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group grid h-24 w-40 shrink-0 place-items-center rounded-lg border border-zinc-200 bg-zinc-50 p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:bg-white hover:shadow-xl hover:shadow-zinc-950/10 dark:border-white/10 dark:bg-zinc-950/60 dark:hover:border-emerald-400/30 dark:hover:shadow-black/30"
                    aria-label={`Visit ${partner.name}`}
                  >
                    <span className="sr-only">{partner.name}</span>
                    {partner.logo ? (
                      <Image
                        src={partner.logo}
                        alt={`${partner.name} logo`}
                        width={150}
                        height={56}
                        className="max-h-12 w-auto object-contain transition duration-300 group-hover:scale-105"
                      />
                    ) : null}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
