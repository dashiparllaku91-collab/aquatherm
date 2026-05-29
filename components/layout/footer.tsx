import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { categories, siteContent } from "@/lib/content";
import {
  getPrimaryEmail,
  getPrimaryPhone,
  getWhatsAppUrl,
} from "@/services/contact";
import { Container } from "@/components/ui/container";

export function Footer() {
  const address =
    siteContent.contact.addresses.find((item) => item.includes("Rruga")) ??
    "Rruga e Kavajes, Qendra CONDOR, Tirane, Albania";

  return (
    <footer className="relative overflow-hidden bg-zinc-950 text-white dark:bg-[#0d0d10]">
      <div className="premium-grid absolute inset-0 opacity-25" />
      <Container className="relative py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-zinc-950">
                <span className="h-5 w-5 rounded-full border-4 border-emerald-500" />
              </span>
              <div>
                <p className="font-bold">Aquatherm MJ</p>
                <p className="text-xs uppercase tracking-[0.22em] text-emerald-400">
                  Premium Tubacione
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-7 text-zinc-400">
              Lider global ne industrine e tubacioneve, me zgjidhje inovative
              dhe te qendrueshme per projekte rezidenciale, komerciale dhe
              industriale.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-400">
              Company
            </h3>
            <div className="mt-5 grid gap-3 text-sm text-zinc-300">
              <Link href="/about" className="hover:text-emerald-400">
                Rreth Nesh
              </Link>
              <Link href="/services" className="hover:text-emerald-400">
                Sherbimet
              </Link>
              <Link href="/contact" className="hover:text-emerald-400">
                Kontakt
              </Link>
              <Link href="/privacy" className="hover:text-emerald-400">
                Privatësia
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-400">
              Kategorite
            </h3>
            <div className="mt-5 grid gap-3 text-sm text-zinc-300">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/categories/${category.slug}`}
                  className="hover:text-emerald-400"
                >
                  {category.title}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-zinc-400">
              Kontakt
            </h3>
            <div className="mt-5 grid gap-4 text-sm text-zinc-300">
              <a
                href={`tel:${getPrimaryPhone()}`}
                className="flex gap-3 hover:text-emerald-400"
              >
                <Phone className="mt-0.5 h-4 w-4 text-emerald-400" />
                {getPrimaryPhone()}
              </a>
              <a
                href={`mailto:${getPrimaryEmail()}`}
                className="flex gap-3 hover:text-emerald-400"
              >
                <Mail className="mt-0.5 h-4 w-4 text-emerald-400" />
                {getPrimaryEmail()}
              </a>
              <p className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                {address}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Aquatherm MJ. All rights reserved.</p>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noreferrer"
            className="text-emerald-400 hover:text-emerald-300"
          >
            WhatsApp consultation
          </a>
        </div>
      </Container>
    </footer>
  );
}
