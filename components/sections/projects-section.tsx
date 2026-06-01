 "use client";

import { ArrowUpRight, Building2, Hotel, MapPin, Waves } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { notableProjects, projects } from "@/lib/content";
import { getLocalizedProject } from "@/lib/localized-content";

const icons = [Hotel, Building2, Waves];

export function ProjectsSection() {
  const { language } = useLanguage();
  const localizedProjects = projects.map((project) =>
    getLocalizedProject(language, project),
  );
  const [featuredProject, ...secondaryProjects] = localizedProjects;
  const localizedNotableProjects =
    language === "sq"
      ? notableProjects
      : [
          "Hotel Butrinti, Saranda",
          "Alpas Center",
          "Artificial Lake Residence",
          "Utopia Hotel, Ksamil",
          "San Angelo Resort, Saranda",
          "Ionian Bay Luxury Resort",
        ];
  const statItems =
    language === "sq"
      ? [
          { value: "500+", label: "Projekte te realizuara", caption: "Ne Shqiperi dhe rajon" },
          { value: "25+", label: "Vite eksperience", caption: "Ne tregun shqiptar" },
          { value: "15", label: "Vite garanci", caption: "Per sistemet kryesore" },
          { value: "24/7", label: "Mbeshtetje teknike", caption: "Per projektet aktive" },
        ]
      : [
          { value: "500+", label: "Completed projects", caption: "Across Albania and the region" },
          { value: "25+", label: "Years of experience", caption: "In the Albanian market" },
          { value: "15", label: "Years warranty", caption: "For core systems" },
          { value: "24/7", label: "Technical support", caption: "For active projects" },
        ];

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f7faf7,#eef5f0)] py-20 text-zinc-950 sm:py-24 dark:bg-[linear-gradient(180deg,#101311,#141916)] dark:text-white">
      <div className="premium-grid absolute inset-0 opacity-20" />
      <div className="absolute left-1/2 top-0 h-64 w-[38rem] -translate-x-1/2 rounded-full bg-emerald-400/10 blur-3xl" />
      <Container className="relative">
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <Reveal>
            <div className="rounded-[2rem] border border-zinc-200/80 bg-white p-6 shadow-[0_20px_70px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-white/[0.05] sm:p-8">
              <div className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 shadow-sm dark:border-emerald-400/20 dark:bg-white/10 dark:text-emerald-200">
                {language === "sq" ? "Projekte te Suksesshme" : "Successful Projects"}
              </div>
              <h2 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
                {language === "sq"
                  ? "500+ Projekte te Realizuara me Sukses"
                  : "500+ Successfully Delivered Projects"}
              </h2>
              <p className="mt-5 text-pretty text-lg leading-8 text-zinc-600 dark:text-zinc-300">
                {language === "sq"
                  ? "Nga hotele luksoze deri tek komplekse industriale, zgjidhjet tona te tubacioneve kane kontribuar ne realizimin e projekteve me te rendesishme ne Shqiperi dhe rajon."
                  : "From luxury hotels to industrial complexes, our piping solutions have supported some of the most important projects in Albania and the region."}
              </p>

              {featuredProject ? (
                <div className="mt-8 rounded-[1.75rem] border border-emerald-200/70 bg-[linear-gradient(135deg,#ffffff,#f4fbf7)] p-6 shadow-sm dark:border-emerald-400/20 dark:bg-[linear-gradient(135deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))]">
                  <div className="flex items-start justify-between gap-4">
                    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-950/15 dark:bg-emerald-300 dark:text-zinc-950">
                      <Hotel className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-700 ring-1 ring-emerald-200 dark:bg-white/10 dark:text-emerald-200 dark:ring-white/10">
                      {featuredProject.type}
                    </span>
                  </div>
                  <h3 className="mt-8 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
                    {featuredProject.title}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-300">
                    {featuredProject.description}
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                    <MapPin className="h-4 w-4" />
                    {featuredProject.location}
                  </div>
                </div>
              ) : null}
            </div>
          </Reveal>

          <div className="grid gap-6">
            <div className="grid gap-4 md:grid-cols-2">
              {secondaryProjects.map((project, index) => {
                const Icon = icons[(index + 1) % icons.length];

                return (
                  <Reveal key={project.slug} delay={index * 0.06}>
                    <article className="group rounded-[1.5rem] border border-zinc-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-zinc-950/10 dark:border-white/10 dark:bg-white/[0.05] dark:hover:border-emerald-400/30 dark:hover:shadow-black/20">
                      <div className="flex items-start gap-4">
                        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald-50 text-emerald-700 shadow-sm dark:bg-emerald-400/10 dark:text-emerald-300">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">
                              {project.title}
                            </h3>
                            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-700 dark:bg-white/10 dark:text-zinc-300">
                              {project.type}
                            </span>
                          </div>
                          <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                            {project.description}
                          </p>
                          <div className="mt-4 flex items-center justify-between gap-3">
                            <p className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                              <MapPin className="h-4 w-4" />
                              {project.location}
                            </p>
                            <ArrowUpRight className="h-4 w-4 text-zinc-400 transition group-hover:text-emerald-600 dark:group-hover:text-emerald-300" />
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {statItems.map((stat, index) => (
                <Reveal key={stat.label} delay={0.15 + index * 0.05}>
                  <div className="rounded-[1.5rem] border border-zinc-200/80 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.05]">
                    <div className="text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                      {stat.value}
                    </div>
                    <div className="mt-3 text-base font-semibold text-zinc-950 dark:text-white">
                      {stat.label}
                    </div>
                    <div className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                      {stat.caption}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <div className="rounded-[1.75rem] border border-zinc-200/80 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.05] sm:p-8">
                <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-white">
                  {language === "sq" ? "Projekte te Degjuara" : "Notable Projects"}
                </h3>
                <div className="mt-5 flex flex-wrap gap-3">
                  {localizedNotableProjects.map((project) => (
                    <div
                      key={project}
                      className="rounded-full border border-zinc-200/80 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-700 transition hover:border-emerald-200 hover:bg-emerald-50 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-200 dark:hover:bg-white/[0.08]"
                    >
                      {project}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
