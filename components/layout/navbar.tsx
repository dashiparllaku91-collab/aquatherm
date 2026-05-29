"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { categories } from "@/lib/content";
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
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/search"
            className="grid h-11 w-11 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:text-emerald-700 hover:shadow-md"
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </Link>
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
            className="fixed inset-0 z-50 bg-zinc-950/40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="ml-auto flex h-full w-[min(88vw,380px)] flex-col bg-white p-5 shadow-2xl dark:bg-zinc-950"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-zinc-950 dark:text-zinc-50">
                  Aquatherm MJ
                </span>
                <ThemeToggle />
                <button
                  className="grid h-10 w-10 place-items-center rounded-full bg-zinc-100 dark:bg-white/10"
                  onClick={() => setOpen(false)}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-8 space-y-2">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-4 py-3 font-semibold text-zinc-800 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-white/10"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/search"
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-3 font-semibold text-zinc-800 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-white/10"
                >
                  Kerkim
                </Link>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
