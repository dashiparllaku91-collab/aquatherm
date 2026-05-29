import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionTitle } from "@/components/ui/section-title";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "Privacy and terms information for Aquatherm MJ Modern Redesign.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="bg-[linear-gradient(180deg,#ffffff,#f8fafc)] py-16 sm:py-20">
      <Container>
        <SectionTitle
          eyebrow="Ligjore"
          title="Privatesia dhe Kushtet"
          description="Faqja burimore referonte lidhje per privatesine dhe kushtet pa faqe publike te dedikuara. Kjo faqe eshte pergatitur per permbajtjen ligjore finale."
        />
        <div className="mt-8 max-w-3xl space-y-5 text-zinc-600">
          <p>
            Te dhenat e kontaktit te Aquatherm MJ perdoren vetem per t&apos;iu
            pergjigjur kerkesave te klienteve dhe projekteve.
          </p>
          <p>
            Zevendesoni kete tekst me politiken ligjore finale perpara
            publikimit ne domain prodhimi.
          </p>
        </div>
      </Container>
    </section>
  );
}
