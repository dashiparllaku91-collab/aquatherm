import type { Metadata } from "next";
import { CompanyIntro } from "@/components/sections/company-intro";
import { CTASection } from "@/components/sections/cta-section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionTitle } from "@/components/ui/section-title";
import { getSection } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Aquatherm MJ Albania, official representation, technology, quality, and guarantees.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const partners = getSection("partneret-tane-nderkombetare");

  return (
    <>
      <section className="bg-[radial-gradient(circle_at_top_left,#ecfdf5,transparent_36%),#f8fafc] py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="rounded-lg border border-zinc-200/80 bg-white/75 p-6 shadow-xl shadow-zinc-950/5 backdrop-blur sm:p-8">
              <SectionTitle
                eyebrow="Rreth Nesh"
                title="Rreth Aquatherm MJ"
                description={partners?.text.join(" ")}
              />
            </div>
          </Reveal>
        </Container>
      </section>
      <CompanyIntro />
      <CTASection />
    </>
  );
}
