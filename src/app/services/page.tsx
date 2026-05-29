import type { Metadata } from "next";
import { CTASection } from "@/components/sections/cta-section";
import { ServicesSection } from "@/components/sections/services-section";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Aquatherm MJ applications and services for commercial, residential, industrial, and specialized environments.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesSection />
      <CTASection />
    </>
  );
}
