import {
  ArrowRight,
  Download,
  DraftingCompass,
  Mail,
  Settings,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";
import { catalogs } from "@/lib/content";

const iconMap = {
  tools: Wrench,
  drafting: DraftingCompass,
  cogs: Settings,
};

const accentMap = {
  emerald: {
    text: "text-emerald-600 dark:text-emerald-300",
    bg: "bg-emerald-50 dark:bg-emerald-400/10",
  },
  sky: {
    text: "text-sky-600 dark:text-sky-300",
    bg: "bg-sky-50 dark:bg-sky-400/10",
  },
  violet: {
    text: "text-violet-600 dark:text-violet-300",
    bg: "bg-violet-50 dark:bg-violet-400/10",
  },
};

export function CatalogsSection() {
  const featured = catalogs[0];
  const FeaturedIcon = iconMap[featured.icon];

  return (
    <section className="bg-white py-20 transition-colors duration-300 dark:bg-zinc-950 sm:py-24">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Dokumentacioni Teknik"
            title="Kataloget dhe Broshurat Teknike"
            description="Aksesoni dokumentacionin teknik dhe kataloget profesionale te Aquatherm per te eksploruar gamen tone te plote te produkteve."
            align="center"
          />
        </Reveal>

        <div className="mt-12 overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.08)] dark:border-white/10 dark:bg-zinc-900/70 dark:shadow-black/25">
          <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
            <Reveal>
              <div className="relative h-full min-h-[420px] overflow-hidden bg-zinc-950 p-8 text-white sm:p-10">
                <div className="premium-grid absolute inset-0 opacity-25" />
                <div className="absolute -right-24 top-12 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
                <div className="relative flex h-full flex-col justify-between gap-10">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-300">
                      Biblioteka teknike
                    </p>
                    <h3 className="mt-5 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                      Dokumente per projektim, porosi dhe instalim.
                    </h3>
                    <p className="mt-5 max-w-xl text-base leading-8 text-zinc-300">
                      Zgjidhni katalogun qe i pershtatet fazes se projektit:
                      komponentet, projektimi ose specifikimet teknike.
                    </p>
                  </div>

                  <a
                    href={featured.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-zinc-950 transition hover:-translate-y-0.5 hover:bg-zinc-100"
                  >
                    Shkarko udhezuesin kryesor
                    <Download className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Reveal>

            <div className="p-5 sm:p-7 lg:p-8">
              <Reveal delay={0.06}>
                <div className="mb-5 rounded-[1.4rem] border border-zinc-200/80 bg-zinc-50 p-5 dark:border-white/10 dark:bg-white/6">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div className="relative h-36 w-28 shrink-0 rounded-[1rem] bg-white p-4 shadow-xl dark:bg-zinc-950">
                      <div className="flex h-full flex-col">
                        <div className="text-center text-sm font-black text-emerald-600 dark:text-emerald-300">
                          AQUATHERM
                        </div>
                        <div className="grid flex-1 place-items-center">
                          <FeaturedIcon className="h-9 w-9 text-emerald-600 dark:text-emerald-300" />
                        </div>
                        <div className="text-center text-[11px] text-zinc-500">
                          {featured.edition}
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="mb-2 inline-flex rounded-full bg-red-500 px-2.5 py-1 text-xs font-bold text-white">
                        PDF
                      </div>
                      <h4 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                        {featured.title}
                      </h4>
                      <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                        {featured.description}
                      </p>
                      <p className="mt-3 text-sm font-semibold text-zinc-500 dark:text-zinc-400">
                        {featured.meta}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <div className="grid gap-3">
                {catalogs.slice(1).map((catalog, index) => {
                  const Icon = iconMap[catalog.icon];
                  const accent = accentMap[catalog.accent];

                  return (
                    <Reveal key={catalog.title} delay={0.1 + index * 0.05}>
                      <a
                        href={catalog.href}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center gap-4 rounded-[1.2rem] border border-zinc-200/80 bg-white p-4 transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-lg dark:border-white/10 dark:bg-zinc-950/60 dark:hover:border-emerald-400/30"
                      >
                        <div
                          className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${accent.bg}`}
                        >
                          <Icon className={`h-6 w-6 ${accent.text}`} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-zinc-950 dark:text-zinc-50">
                            {catalog.title}
                          </h4>
                          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                            {catalog.meta}
                          </p>
                        </div>
                        <ArrowRight className="ml-auto h-4 w-4 text-zinc-400 transition group-hover:translate-x-1 group-hover:text-emerald-600" />
                      </a>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <Reveal delay={0.12}>
          <div className="relative mt-8 overflow-hidden rounded-[1.5rem] border border-emerald-200/40 bg-emerald-50 p-6 text-zinc-950 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-white sm:p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">
                  Kerkoni materiale te tjera teknike
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                  Nese keni nevoje per me shume informacion ose materiale
                  teknike specifike, kontaktoni ekipin tone teknik.
                </p>
              </div>
              <Button href="/contact" variant="secondary">
                <Mail className="h-4 w-4" />
                Na Kontaktoni
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
