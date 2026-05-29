import { Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getPrimaryEmail, getWhatsAppUrl } from "@/services/contact";

export function CTASection() {
  return (
    <section className="bg-white py-20 transition-colors duration-300 dark:bg-zinc-950 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-emerald-600 to-zinc-950 p-8 text-white shadow-2xl shadow-emerald-900/20 sm:p-12 lg:p-16">
          <div className="premium-grid absolute inset-0 opacity-30" />
          <div className="relative max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-100">
              Mbeshtetje per projektin
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
              Planifikoni instalimin tuaj te radhes me Aquatherm MJ.
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/75">
              Kerkoni keshillim per produktet, materiale teknike ose oferte per
              sisteme rezidenciale, komerciale dhe industriale.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={`mailto:${getPrimaryEmail()}`} variant="secondary">
                <Mail className="h-4 w-4" />
                Dergo email
              </Button>
              <Button href={getWhatsAppUrl()} variant="dark">
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
