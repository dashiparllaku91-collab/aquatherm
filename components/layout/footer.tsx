import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { siteContent } from "@/lib/content";
import {
  getPrimaryEmail,
  getPrimaryPhone,
  getWhatsAppUrl,
} from "@/services/contact";

export function Footer() {
  const address =
    siteContent.contact.addresses.find((item) => item.includes("Rruga")) ??
    "Rruga e Kavajes, Qendra CONDOR, Tirane, Albania";

  return (
    <footer className="relative overflow-hidden border-t border-zinc-200/70 bg-zinc-950 text-white transition-colors duration-300 dark:border-white/10 dark:bg-[#0b0d10]">
      <div className="premium-grid absolute inset-0 opacity-[0.14]" />
      <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/40 to-transparent" />

      <Container className="relative py-10 sm:py-14">
        <div className="rounded-lg border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-emerald-200">
                <ShieldCheck className="h-3.5 w-3.5" />
                Konsultim teknik
              </div>
              <h2 className="mt-5 max-w-3xl text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                Zgjidhni sistemin e duhur per projektin tuaj.
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-300 sm:text-base">
                Ekipi Aquatherm MJ ju ndihmon me orientim teknik, produkte te
                certifikuara dhe zgjidhje tubacionesh per ndertime serioze.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-zinc-950 shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-0.5 hover:bg-zinc-100"
              >
                Na Kontaktoni
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-bold text-white transition duration-300 hover:-translate-y-0.5 hover:border-emerald-300/35 hover:bg-white/10"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="grid gap-6 py-10 lg:grid-cols-[0.95fr_1.4fr] lg:py-12">
          <div className="rounded-lg border border-white/10 bg-white/[0.035] p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-zinc-950 shadow-lg shadow-black/20">
                <span className="h-5 w-5 rounded-full border-[5px] border-emerald-500" />
              </span>
              <div>
                <p className="text-lg font-bold tracking-tight">Aquatherm MJ</p>
                <p className="text-xs uppercase tracking-[0.22em] text-emerald-300">
                  Sisteme Tubacionesh
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-7 text-zinc-400">
              Zgjidhje tubacionesh dhe sisteme teknike per projekte
              rezidenciale, komerciale dhe industriale ne Shqiperi.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-zinc-300">
              <span className="rounded-full border border-white/10 px-3 py-1.5">
                15 vite garanci
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1.5">
                Teknologji gjermane
              </span>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-white/[0.035] p-5 transition duration-300 hover:border-emerald-300/30 hover:bg-white/[0.06]">
              <a
                href={`tel:${getPrimaryPhone()}`}
                className="group flex gap-4 text-zinc-300 transition hover:text-white"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-emerald-300/10 text-emerald-300 transition group-hover:bg-emerald-300 group-hover:text-zinc-950">
                  <Phone className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">
                    Telefon
                  </span>
                  <span className="mt-1 block text-sm font-semibold">
                    {getPrimaryPhone()}
                  </span>
                </span>
              </a>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.035] p-5 transition duration-300 hover:border-emerald-300/30 hover:bg-white/[0.06]">
              <a
                href={`mailto:${getPrimaryEmail()}`}
                className="group flex gap-4 text-zinc-300 transition hover:text-white"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sky-300/10 text-sky-300 transition group-hover:bg-sky-300 group-hover:text-zinc-950">
                  <Mail className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">
                    Email
                  </span>
                  <span className="mt-1 block text-sm font-semibold">
                    {getPrimaryEmail()}
                  </span>
                </span>
              </a>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.035] p-5 sm:col-span-2">
              <p className="flex gap-4 text-zinc-300">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-emerald-300">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">
                    Showroom
                  </span>
                  <span className="mt-1 block text-sm leading-6">
                    {address}
                  </span>
                </span>
              </p>
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.035] p-5 sm:col-span-2">
              <p className="flex gap-4 text-zinc-300">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 text-emerald-300">
                  <Clock className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">
                    Sherbim
                  </span>
                  <span className="mt-1 block text-sm leading-6">
                    Konsultim teknik dhe asistence per zgjedhjen e sistemeve per
                    projektin tuaj.
                  </span>
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 Aquatherm MJ. Te gjitha te drejtat e rezervuara.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="transition hover:text-emerald-300">
              Privatesia
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
