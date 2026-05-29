import { Building2, Hotel, MapPin, Waves } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { getSection, notableProjects, projects } from "@/lib/content";
import { cn } from "@/utils/cn";

const accentMap = {
  emerald: {
    icon: "from-emerald-400 to-emerald-600",
    text: "text-emerald-300",
    ring: "ring-emerald-400/20",
  },
  sky: {
    icon: "from-sky-400 to-sky-600",
    text: "text-sky-300",
    ring: "ring-sky-400/20",
  },
  violet: {
    icon: "from-violet-400 to-violet-600",
    text: "text-violet-300",
    ring: "ring-violet-400/20",
  },
};

const icons = [Hotel, Building2, Waves];
const statItems = [
  {
    value: "500+",
    label: "Projekte te realizuara",
    caption: "Ne Shqiperi dhe rajon",
  },
  { value: "25+", label: "Vite eksperience", caption: "Ne tregun shqiptar" },
  { value: "15", label: "Vite garanci", caption: "Per sistemet kryesore" },
  {
    value: "24/7",
    label: "Mbeshtetje teknike",
    caption: "Per projektet aktive",
  },
];

export function ProjectsSection() {
  const section = getSection("projects");

  return (
    <section className="relative overflow-hidden bg-zinc-950 py-20 text-white sm:py-24">
      <div className="premium-grid absolute inset-0 opacity-60" />
      <div className="dot-texture absolute inset-0 opacity-20" />
      <div className="absolute left-1/2 top-0 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
      <Container className="relative">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-emerald-200 backdrop-blur">
              Projekte te Suksesshme
            </div>
            <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              {section?.title ?? "500+ Projekte te Realizuara me Sukses"}
            </h2>
            <p className="mt-5 text-pretty text-lg leading-8 text-zinc-300">
              {section?.text[0]}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.95fr_1.35fr]">
          <div className="space-y-5">
            {projects.map((project, index) => {
              const Icon = icons[index % icons.length];
              const accent = accentMap[project.accent];
              return (
                <Reveal key={project.slug} delay={index * 0.06}>
                  <article
                    className={cn(
                      "glass-panel group rounded-lg p-5 ring-1 transition duration-300 hover:-translate-y-1 hover:bg-white/12",
                      accent.ring,
                    )}
                  >
                    <div className="flex gap-4">
                      <div
                        className={cn(
                          "grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-gradient-to-br text-white shadow-lg",
                          accent.icon,
                        )}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-semibold">
                            {project.title}
                          </h3>
                          <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-300">
                            {project.type}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-6 text-zinc-300">
                          {project.description}
                        </p>
                        <p
                          className={cn(
                            "mt-3 flex items-center gap-2 text-sm font-semibold",
                            accent.text,
                          )}
                        >
                          <MapPin className="h-4 w-4" />
                          {project.location}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {statItems.map((stat, index) => (
              <Reveal key={stat.label} delay={0.15 + index * 0.05}>
                <div className="glass-panel rounded-lg p-6 sm:p-8">
                  <div className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                    {stat.value}
                  </div>
                  <div className="mt-3 text-base font-semibold">
                    {stat.label}
                  </div>
                  <div className="mt-2 text-sm text-zinc-400">
                    {stat.caption}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-12">
            <h3 className="text-center text-xl font-semibold tracking-tight">
              Projekte te Degjuara
            </h3>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {notableProjects.map((project) => (
                <div
                  key={project}
                  className="glass-panel rounded-lg px-4 py-3 text-sm text-zinc-200 transition hover:bg-white/12"
                >
                  {project}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
