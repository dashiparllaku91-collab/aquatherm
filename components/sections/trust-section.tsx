import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { partners } from "@/lib/content";

export function TrustSection() {
  return (
    <section className="border-y border-zinc-200 bg-zinc-50 py-12 transition-colors duration-300 dark:border-white/10 dark:bg-zinc-900/45">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-md">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-600">
                Trusted network
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                Partneret tane nderkombetare
              </h2>
              <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                Brende dhe teknologji te zgjedhura per projekte profesionale ne
                Shqiperi.
              </p>
            </div>
            <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3 lg:max-w-3xl xl:grid-cols-4">
              {partners.map((partner) => (
                <a
                  key={partner.name}
                  href={partner.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid h-24 place-items-center rounded-lg border border-zinc-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-zinc-950/10 dark:border-white/10 dark:bg-zinc-950/60 dark:hover:border-emerald-400/30 dark:hover:shadow-black/30"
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
        </Reveal>
      </Container>
    </section>
  );
}
