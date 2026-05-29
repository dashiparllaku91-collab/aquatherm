import {
  Download,
  DraftingCompass,
  FileText,
  Mail,
  Settings,
  Star,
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
    panel:
      "from-emerald-50 to-emerald-100 dark:from-emerald-950/35 dark:to-zinc-900",
    text: "text-emerald-600 dark:text-emerald-300",
    button: "from-emerald-600 to-emerald-700",
  },
  sky: {
    panel: "from-sky-50 to-blue-100 dark:from-sky-950/35 dark:to-zinc-900",
    text: "text-sky-600 dark:text-sky-300",
    button: "from-sky-600 to-blue-700",
  },
  violet: {
    panel:
      "from-violet-50 to-purple-100 dark:from-violet-950/35 dark:to-zinc-900",
    text: "text-violet-600 dark:text-violet-300",
    button: "from-violet-600 to-purple-700",
  },
};

export function CatalogsSection() {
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

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {catalogs.map((catalog, index) => {
            const Icon = iconMap[catalog.icon];
            const accent = accentMap[catalog.accent];
            return (
              <Reveal key={catalog.title} delay={index * 0.06}>
                <article className="group overflow-hidden rounded-lg border border-zinc-200/80 bg-white shadow-[0_18px_60px_rgba(15,23,42,0.06)] transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-[0_24px_70px_rgba(15,23,42,0.11)] dark:border-white/10 dark:bg-zinc-900/70 dark:shadow-black/20 dark:hover:border-emerald-400/30">
                  <div
                    className={`relative grid h-64 place-items-center bg-gradient-to-br ${accent.panel}`}
                  >
                    <div className="relative h-40 w-32 rounded-lg bg-white p-4 shadow-2xl transition duration-500 group-hover:scale-105 group-hover:rotate-2 dark:bg-zinc-950/90">
                      <div className="flex h-full flex-col">
                        <div className="text-center">
                          <div className={`text-lg font-black ${accent.text}`}>
                            AQUATHERM
                          </div>
                          <div className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                            {catalog.title.replace("Aquatherm ", "")}
                          </div>
                        </div>
                        <div className="grid flex-1 place-items-center">
                          <Icon className={`h-10 w-10 ${accent.text}`} />
                        </div>
                        <div className="text-center text-xs text-zinc-500">
                          {catalog.edition}
                        </div>
                      </div>
                    </div>
                    <div className="absolute right-4 top-4 rounded-full bg-red-500 px-3 py-1 text-xs font-bold text-white">
                      PDF
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                      {catalog.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                      {catalog.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-sm text-zinc-500 dark:text-zinc-400">
                        {catalog.meta}
                      </span>
                      <div className="flex text-yellow-500">
                        {Array.from({ length: 5 }).map((_, starIndex) => (
                          <Star
                            key={starIndex}
                            className="h-3.5 w-3.5 fill-current"
                          />
                        ))}
                      </div>
                    </div>
                    <a
                      href={catalog.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r ${accent.button} px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl`}
                    >
                      <Download className="h-4 w-4" />
                      Shkarko Tani
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.12}>
          <div className="relative mt-16 overflow-hidden rounded-lg bg-gradient-to-br from-emerald-600 to-zinc-950 p-8 text-center text-white shadow-2xl shadow-emerald-900/20 sm:p-12">
            <div className="premium-grid absolute inset-0 opacity-30" />
            <div className="relative">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white/15">
                <FileText className="h-8 w-8" />
              </div>
              <h3 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
                Kerkoni materiale te tjera teknike
              </h3>
              <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-white/75">
                Nese keni nevoje per me shume informacion ose materiale teknike
                specifike, kontaktoni ekipin tone teknik.
              </p>
              <div className="mt-7">
                <Button href="/contact" variant="secondary">
                  <Mail className="h-4 w-4" />
                  Na Kontaktoni
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
