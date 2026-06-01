"use client";

import Image from "next/image";
import Link from "next/link";
import aquathermWhiteLogo from "../../src/app/Aquatherm-white.png";
import { useLanguage } from "@/components/i18n/language-provider";
import { Container } from "@/components/ui/container";

const footerLinks = {
  sq: {
    products: [
      { label: "Green Pipe", href: "/solutions" },
      { label: "Blue Pipe", href: "/solutions/aquatherm-blue" },
      { label: "Climatherm", href: "/products" },
      { label: "Lilac Pipe", href: "/products" },
      { label: "Rakorderi & valvula", href: "/solutions/ppr-fittings-parts" },
    ],
    applications: [
      { label: "Uje i pijshem", href: "/products" },
      { label: "Ngrohje", href: "/products" },
      { label: "Ftohje", href: "/products" },
      { label: "Industri", href: "/products" },
    ],
    company: [
      { label: "Rreth nesh", href: "/about" },
      { label: "Qendrueshmeria", href: "/about" },
      { label: "Rrjeti i instaluesve", href: "/products" },
      { label: "Kontakt", href: "/contact" },
    ],
  },
  en: {
    products: [
      { label: "Green Pipe", href: "/solutions" },
      { label: "Blue Pipe", href: "/solutions/aquatherm-blue" },
      { label: "Climatherm", href: "/products" },
      { label: "Lilac Pipe", href: "/products" },
      { label: "Fittings & valves", href: "/solutions/ppr-fittings-parts" },
    ],
    applications: [
      { label: "Drinking water", href: "/products" },
      { label: "Heating", href: "/products" },
      { label: "Cooling", href: "/products" },
      { label: "Industry", href: "/products" },
    ],
    company: [
      { label: "About us", href: "/about" },
      { label: "Sustainability", href: "/about" },
      { label: "Installer network", href: "/products" },
      { label: "Contact", href: "/contact" },
    ],
  },
} as const;

const footerColumns = {
  sq: {
    labels: {
      products: "PRODUKTET",
      applications: "APLIKIMET",
      company: "KOMPANIA",
      city: "Tirane - Shqiperi",
      note:
        "(c) 2026 Aquatherm Albania. aquatherm eshte marke e regjistruar e aquatherm GmbH.",
    },
  },
  en: {
    labels: {
      products: "PRODUCTS",
      applications: "APPLICATIONS",
      company: "COMPANY",
      city: "Tirana - Albania",
      note:
        "(c) 2026 Aquatherm Albania. aquatherm is a registered trademark of aquatherm GmbH.",
    },
  },
} as const;

export function Footer() {
  const { language, t } = useLanguage();
  const content = footerColumns[language];
  const links = footerLinks[language];

  return (
    <footer className="relative overflow-hidden border-t border-white/8 bg-[#061810] py-14 text-white sm:py-18">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.08),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_30%)]" />
      <Container className="max-w-[1160px]">
        <div className="relative grid gap-10 sm:gap-12 lg:grid-cols-[1.25fr_0.9fr_0.8fr_0.8fr] lg:gap-14">
          <div className="max-w-md">
            <Link
              href="/"
              className="inline-flex"
              aria-label="Aquatherm MJ home"
            >
              <Image
                src={aquathermWhiteLogo}
                alt="Aquatherm MJ"
                priority
                sizes="176px"
                className="h-auto w-[176px] object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.22)]"
              />
            </Link>
            <p className="mt-7 text-[15px] leading-8 text-zinc-300">
              {t.footer.body}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-zinc-500">
              {content.labels.products}
            </p>
            <div className="mt-5 grid gap-3 text-[17px] text-zinc-100">
              {links.products.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="w-fit text-zinc-200 transition duration-300 hover:translate-x-1 hover:text-emerald-300"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-zinc-500">
              {content.labels.applications}
            </p>
            <div className="mt-5 grid gap-3 text-[17px] text-zinc-100">
              {links.applications.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="w-fit text-zinc-200 transition duration-300 hover:translate-x-1 hover:text-emerald-300"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[11px] font-semibold tracking-[0.28em] text-zinc-500">
              {content.labels.company}
            </p>
            <div className="mt-5 grid gap-3 text-[17px] text-zinc-100">
              {links.company.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="w-fit text-zinc-200 transition duration-300 hover:translate-x-1 hover:text-emerald-300"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-zinc-500 md:mt-14 md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl text-zinc-500">{content.labels.note}</p>
          <p className="text-zinc-400">{content.labels.city}</p>
        </div>
      </Container>
    </footer>
  );
}
