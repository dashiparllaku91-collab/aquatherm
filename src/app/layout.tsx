import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/components/i18n/language-provider";
import { SiteShell } from "@/components/layout/site-shell";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aquatherm-mj-modern.vercel.app"),
  title: {
    default: "Aquatherm MJ Modern Redesign",
    template: "%s | Aquatherm MJ",
  },
  description:
    "Premium modern ecommerce and company website for Aquatherm MJ Albania, featuring pipe systems, services, categories, and project support.",
  openGraph: {
    type: "website",
    siteName: "Aquatherm MJ",
    title: "Aquatherm MJ Modern Redesign",
    description:
      "Premium Aquatherm MJ catalogue for professional pipe systems, services, and technical project support in Albania.",
    images: ["/assets/01-04c909f1c6.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aquatherm MJ Modern Redesign",
    description:
      "Modern company and ecommerce experience for Aquatherm MJ Albania.",
    images: ["/assets/01-04c909f1c6.jpg"],
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sq"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-white text-zinc-950 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-50">
        <LanguageProvider>
          <SiteShell>{children}</SiteShell>
        </LanguageProvider>
      </body>
    </html>
  );
}
