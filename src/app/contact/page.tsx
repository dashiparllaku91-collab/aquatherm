import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";
import { siteContent } from "@/lib/content";
import {
  getPrimaryEmail,
  getPrimaryPhone,
  getWhatsAppUrl,
} from "@/services/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Aquatherm MJ Albania for product consultation, technical materials, and project quotes.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const address =
    siteContent.contact.addresses.find((item) => item.includes("Rruga")) ??
    "Rruga e Kavajes, Qendra CONDOR, Tirane, Albania";

  return (
    <section className="bg-[linear-gradient(180deg,#ffffff,#f8fafc)] py-16 transition-colors duration-300 dark:bg-[linear-gradient(180deg,#111113,#18181b)] sm:py-20">
      <Container className="grid gap-10 lg:grid-cols-[0.9fr_1fr]">
        <div>
          <SectionTitle
            eyebrow="Kontakt"
            title="Na Kontaktoni"
            description="Merrni ndihme profesionale per produktet, specifikimet, kataloget dhe kerkesat e projektit."
          />
          <div className="mt-8 grid gap-4">
            <a
              href={`tel:${getPrimaryPhone()}`}
              className="flex gap-4 rounded-lg border border-zinc-200 bg-white/70 p-5 transition hover:border-emerald-200 hover:bg-emerald-50 dark:border-white/10 dark:bg-white/8 dark:hover:border-emerald-400/30 dark:hover:bg-emerald-400/10"
            >
              <Phone className="h-6 w-6 text-emerald-600" />
              <span>
                <strong className="block text-zinc-950 dark:text-zinc-50">
                  Telefon
                </strong>
                {getPrimaryPhone()}
              </span>
            </a>
            <a
              href={`mailto:${getPrimaryEmail()}`}
              className="flex gap-4 rounded-lg border border-zinc-200 bg-white/70 p-5 transition hover:border-emerald-200 hover:bg-emerald-50 dark:border-white/10 dark:bg-white/8 dark:hover:border-emerald-400/30 dark:hover:bg-emerald-400/10"
            >
              <Mail className="h-6 w-6 text-emerald-600" />
              <span>
                <strong className="block text-zinc-950 dark:text-zinc-50">
                  Email
                </strong>
                {getPrimaryEmail()}
              </span>
            </a>
            <p className="flex gap-4 rounded-lg border border-zinc-200 bg-white/70 p-5 dark:border-white/10 dark:bg-white/8">
              <MapPin className="h-6 w-6 shrink-0 text-emerald-600" />
              <span>
                <strong className="block text-zinc-950 dark:text-zinc-50">
                  Adresa
                </strong>
                {address}
              </span>
            </p>
            <p className="flex gap-4 rounded-lg border border-zinc-200 bg-white/70 p-5 dark:border-white/10 dark:bg-white/8">
              <Clock className="h-6 w-6 text-emerald-600" />
              <span>
                <strong className="block text-zinc-950 dark:text-zinc-50">
                  Orari
                </strong>
                E Hene - E Premte: 8:00 - 17:00, E Shtune: 8:00 - 13:00
              </span>
            </p>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-lg bg-zinc-950 p-6 text-white shadow-2xl shadow-zinc-950/20 dark:bg-[#0d0d10] sm:p-8">
          <div className="premium-grid absolute inset-0 opacity-25" />
          <div className="relative">
            <h2 className="text-2xl font-semibold">Kerkoni nje oferte</h2>
            <p className="mt-3 text-sm leading-6 text-zinc-400">
              Ky formular eshte gati per integrim me CRM ose sherbim emaili. Per
              kontakt te menjehershem perdorni kanalet direkte.
            </p>
            <div className="mt-8 grid gap-4">
              <label className="sr-only" htmlFor="name">
                Emri
              </label>
              <input
                id="name"
                className="h-12 rounded-md border border-white/10 bg-white/10 px-4 text-white outline-none placeholder:text-zinc-500 focus:border-emerald-400"
                placeholder="Emri"
              />
              <label className="sr-only" htmlFor="contact">
                Email ose telefon
              </label>
              <input
                id="contact"
                className="h-12 rounded-md border border-white/10 bg-white/10 px-4 text-white outline-none placeholder:text-zinc-500 focus:border-emerald-400"
                placeholder="Email ose telefon"
              />
              <label className="sr-only" htmlFor="message">
                Detajet e projektit
              </label>
              <textarea
                id="message"
                className="min-h-32 rounded-md border border-white/10 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-zinc-500 focus:border-emerald-400"
                placeholder="Detajet e projektit"
              />
              <Button href={`mailto:${getPrimaryEmail()}`} variant="secondary">
                Dergo me email
              </Button>
              <Button href={getWhatsAppUrl()} variant="primary">
                Vazhdo ne WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
