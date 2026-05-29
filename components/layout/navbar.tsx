"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { categories } from "@/lib/content";
import { getWhatsAppUrl } from "@/services/contact";
import { cn } from "@/utils/cn";

const links = [
  { label: "Ballina", href: "/" },
  { label: "Rreth Nesh", href: "/about" },
  { label: "Produktet", href: "/products" },
  { label: "Sherbimet", href: "/services" },
  { label: "Kontakt", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/88 shadow-sm shadow-zinc-950/[0.03] backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-zinc-950/82 dark:shadow-black/20">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="Aquatherm MJ home"
        >
          <span className="grid h-11 w-11 place-items-center rounded-full bg-zinc-950 text-white shadow-lg shadow-emerald-950/10 dark:bg-zinc-100 dark:text-zinc-950">
            <span className="h-5 w-5 rounded-full border-4 border-emerald-400 bg-white transition group-hover:scale-90" />
          </span>
          <span>
            <span className="block text-lg font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
              Aquatherm MJ
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-600">
              Premium Tubacione
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white",
                pathname === link.href &&
                  "bg-zinc-950 text-white hover:bg-zinc-950 hover:text-white",
              )}
            >
              {link.label}
            </Link>
          ))}
          {/*
          <div className="group relative">
            <button className="rounded-full px-4 py-2 text-sm font-semibold text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white">
              Kategorite
            </button>
            <div className="invisible absolute left-1/2 top-10 w-96 -translate-x-1/2 translate-y-2 rounded-lg border border-zinc-200 bg-white/95 p-3 opacity-0 shadow-2xl shadow-zinc-950/12 backdrop-blur transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 dark:border-white/10 dark:bg-zinc-900/95 dark:shadow-black/30">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/categories/${category.slug}`}
                  className="block rounded-md p-3 transition hover:bg-emerald-50 dark:hover:bg-emerald-400/10"
                >
                  <span className="font-semibold text-zinc-950 dark:text-zinc-50">
                    {category.title}
                  </span>
                  <span className="mt-1 block text-sm text-zinc-500 dark:text-zinc-400">
                    {category.description}
                  </span>
                </Link>
              ))}
            </div>
          </div>
          */}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          {/*
          <Link
            href="/search"
            className="grid h-11 w-11 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:text-emerald-700 hover:shadow-md"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </Link>
          */}
          <ThemeToggle />
        </div>

        <button
          className="grid h-11 w-11 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-800 shadow-sm dark:border-white/10 dark:bg-white/8 dark:text-zinc-100 lg:hidden"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[90] bg-zinc-950/75 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="relative ml-auto flex h-dvh w-[min(92vw,410px)] flex-col overflow-y-auto border-l border-white/10 bg-[#0c1014] p-5 text-white shadow-2xl shadow-black/40"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="pointer-events-none absolute inset-0 opacity-20 premium-grid" />
              <div className="pointer-events-none absolute -right-20 top-8 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl" />
              <div className="pointer-events-none absolute -left-24 bottom-20 h-60 w-60 rounded-full bg-sky-500/10 blur-3xl" />

              <div className="relative z-10 flex items-center justify-between">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3"
                  aria-label="Aquatherm MJ home"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-zinc-950 shadow-lg shadow-black/20">
                    <span className="h-5 w-5 rounded-full border-4 border-emerald-500" />
                  </span>
                  <span>
                    <span className="block font-bold tracking-tight">
                      Aquatherm MJ
                    </span>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-300">
                      Premium Tubacione
                    </span>
                  </span>
                </Link>
                <div className="flex items-center gap-2">
                  <ThemeToggle />
                  <button
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/10 text-zinc-100 transition hover:bg-white/15"
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="relative z-10 mt-8 rounded-lg border border-white/10 bg-white/[0.08] p-2 shadow-xl shadow-black/20">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex min-h-12 items-center justify-between rounded-md px-4 py-3 text-base font-semibold text-white transition hover:bg-white/10",
                      pathname === link.href &&
                        "bg-white text-zinc-950 hover:bg-white hover:text-zinc-950",
                    )}
                  >
                    <span>{link.label}</span>
                    <span
                      className={cn(
                        "text-xs text-emerald-300",
                        pathname === link.href && "text-emerald-700",
                      )}
                    >
                      /
                    </span>
                  </Link>
                ))}
                <Link
                  href="/search"
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex min-h-12 items-center justify-between rounded-md px-4 py-3 text-base font-semibold text-white transition hover:bg-white/10",
                    pathname === "/search" &&
                      "bg-white text-zinc-950 hover:bg-white hover:text-zinc-950",
                  )}
                >
                  <span>Kerkim</span>
                  <Search
                    className={cn(
                      "h-4 w-4 text-emerald-300",
                      pathname === "/search" && "text-emerald-700",
                    )}
                  />
                </Link>
              </div>

              <div className="relative z-10 mt-5">
                <p className="px-1 text-xs font-bold uppercase tracking-[0.22em] text-emerald-300">
                  Kategorite
                </p>
                <div className="mt-3 grid gap-2">
                  {categories.map((category) => (
                    <Link
                      key={category.slug}
                      href={`/categories/${category.slug}`}
                      onClick={() => setOpen(false)}
                      className="rounded-lg border border-white/10 bg-white/[0.07] p-4 transition hover:border-emerald-300/30 hover:bg-white/[0.1]"
                    >
                      <span className="block text-base font-semibold text-white">
                        {category.title}
                      </span>
                      <span className="mt-1 line-clamp-2 block text-sm leading-5 text-zinc-300">
                        {category.description}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-auto grid gap-3 pt-6">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-zinc-950 shadow-lg shadow-emerald-950/20 transition hover:-translate-y-0.5 hover:bg-[#38e37a]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
                >
                  Na Kontaktoni
                </Link>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
