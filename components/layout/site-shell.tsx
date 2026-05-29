import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ScrollToTop } from "@/components/layout/scroll-to-top";
import { StructuredData } from "@/components/layout/structured-data";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <StructuredData />
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
