import { AlcaSection } from "@/components/sections/alca-section";
import { CatalogsSection } from "@/components/sections/catalogs-section";
import type { Metadata } from "next";
import { CategoryGrid } from "@/components/sections/category-grid";
import { CompanyIntro } from "@/components/sections/company-intro";
import { CTASection } from "@/components/sections/cta-section";
import { FeaturedProducts } from "@/components/sections/featured-products";
import { FeaturesSection } from "@/components/sections/features-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { ServicesSection } from "@/components/sections/services-section";
import { TrustSection } from "@/components/sections/trust-section";

export const metadata: Metadata = {
  title: "Aquatherm MJ | Premium Tubacione ne Shqiperi",
  description:
    "Aquatherm MJ modern ecommerce catalogue for premium pipe systems, PP-R products, industrial fittings, valves, and technical project solutions in Albania.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustSection />
      <FeaturesSection />
      <FeaturedProducts />
      <CategoryGrid />
      <CompanyIntro />
      <ServicesSection />
      <AlcaSection />
      <ProjectsSection />
      <CatalogsSection />
      <CTASection />
    </>
  );
}
