import { Building2, Flame, ShieldCheck, Wrench } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";
import { getSection } from "@/lib/content";

const icons = [Building2, Flame, Wrench, ShieldCheck];

export function ServicesSection() {
  const section = getSection("solutions");
  const titles = section?.text.slice(1, 5) ?? [];
  const bullets = section?.bullets ?? [];

  return (
    <section className="bg-white py-20 transition-colors duration-300 dark:bg-zinc-950">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow="Aplikime"
            title={section?.title ?? "Aplikime per cdo industri"}
            description={section?.text[0]}
            align="center"
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {titles.map((description, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Reveal key={description} delay={index * 0.06}>
                <article className="h-full rounded-lg border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-zinc-950/10 dark:border-white/10 dark:bg-zinc-900/65 dark:hover:border-emerald-400/30 dark:hover:shadow-black/30">
                  <Icon className="h-9 w-9 text-emerald-600" />
                  <h3 className="mt-5 text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                    {
                      [
                        "Ndertesa Komerciale",
                        "Sisteme Rezidenciale",
                        "Aplikime Industriale",
                        "Mjedise te Specializuara",
                      ][index]
                    }
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {description}
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                    {bullets.slice(index * 4, index * 4 + 3).map((bullet) => (
                      <li key={bullet} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
