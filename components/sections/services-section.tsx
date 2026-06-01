 "use client";

import { Building2, Flame, ShieldCheck, Wrench } from "lucide-react";
import { useLanguage } from "@/components/i18n/language-provider";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";

const icons = [Building2, Flame, Wrench, ShieldCheck];

export function ServicesSection() {
  const { language } = useLanguage();
  const items =
    language === "sq"
      ? [
          {
            title: "Ndertesa Komerciale",
            description:
              "Zgjidhje te plota tubacionesh per ndertesa zyresh, hotele, qendra tregtare dhe komplekse komerciale.",
            bullets: [
              "Sisteme HVAC te avancuara",
              "Tubacione per uje te pijshem",
              "Sisteme zjarrfikes",
            ],
          },
          {
            title: "Sisteme Rezidenciale",
            description:
              "Zgjidhje inovative per shtepi individuale dhe rezidenca me shume njesi, te projektuara per besueshmeri afatgjate.",
            bullets: [
              "Instalime te specializuara",
              "Ngrohje nendysheme",
              "Tubacione per uje te ngrohte",
            ],
          },
          {
            title: "Aplikime Industriale",
            description:
              "Sisteme tubacionesh industriale te projektuara per kushte ekstreme ne prodhim dhe perpunim kimik.",
            bullets: [
              "Instalime te lehta",
              "Perpunim kimik",
              "Temperatura te larta",
            ],
          },
          {
            title: "Mjedise te Specializuara",
            description:
              "Zgjidhje te personalizuara per qendra te dhenash, institucione shendetesore dhe mjedise me kerkesa specifike.",
            bullets: [
              "Rezistence kimikatesh",
              "Qendra te dhenash",
              "Laboratore kerkimi",
            ],
          },
        ]
      : [
          {
            title: "Commercial Buildings",
            description:
              "Complete piping solutions for office buildings, hotels, shopping centers and commercial complexes.",
            bullets: [
              "Advanced HVAC systems",
              "Drinking water piping",
              "Fire protection systems",
            ],
          },
          {
            title: "Residential Systems",
            description:
              "Innovative solutions for homes and multi-unit residences, designed for long-term reliability.",
            bullets: [
              "Specialized installations",
              "Underfloor heating",
              "Hot water piping",
            ],
          },
          {
            title: "Industrial Applications",
            description:
              "Industrial piping systems designed for extreme conditions in production and chemical processing.",
            bullets: [
              "Streamlined installation",
              "Chemical processing",
              "High temperatures",
            ],
          },
          {
            title: "Specialized Environments",
            description:
              "Customized solutions for data centers, healthcare institutions and environments with strict requirements.",
            bullets: [
              "Chemical resistance",
              "Data centers",
              "Research labs",
            ],
          },
        ];

  return (
    <section className="bg-white py-20 transition-colors duration-300 dark:bg-zinc-950">
      <Container>
        <Reveal>
          <SectionTitle
            eyebrow={language === "sq" ? "Aplikime" : "Applications"}
            title={
              language === "sq"
                ? "Aplikime per cdo industri"
                : "Applications for every industry"
            }
            description={
              language === "sq"
                ? "Sistemet tona te tubacioneve jane te pershtatura per nje game te gjere industrish, me performance te larte ne cdo aplikim."
                : "Our piping systems are tailored for a wide range of industries, delivering strong performance in every application."
            }
            align="center"
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className="h-full rounded-lg border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-zinc-950/10 dark:border-white/10 dark:bg-zinc-900/65 dark:hover:border-emerald-400/30 dark:hover:shadow-black/30">
                  <Icon className="h-9 w-9 text-emerald-600" />
                  <h3 className="mt-5 text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                    {item.bullets.map((bullet) => (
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
