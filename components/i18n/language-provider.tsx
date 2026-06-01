"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Language = "sq" | "en";

type NavKey =
  | "home"
  | "about"
  | "products"
  | "solutions"
  | "services"
  | "contact"
  | "search"
  | "categories"
  | "whatsapp"
  | "contactUs"
  | "language"
  | "languageLabel";

type HeroStatKey = "Vite eksperience" | "Vite garanci" | "Projekte";

type Translation = {
  nav: Record<NavKey, string>;
  hero: {
    badge: string;
    title: string;
    description: string;
    productsCta: string;
    phoneCta: string;
    warranty: string;
    quality: string;
    stats: Record<HeroStatKey, string>;
  };
  solutions: {
    eyebrow: string;
    title: string;
    subtitle: string;
    learnMore: string;
  };
  video: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
  };
  footer: {
    badge: string;
    title: string;
    description: string;
    contact: string;
    tagline: string;
    body: string;
    warranty: string;
    german: string;
    phone: string;
    email: string;
    showroom: string;
    service: string;
    serviceText: string;
    rights: string;
    privacy: string;
  };
};

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: Translation;
};

const dictionary: Record<Language, Translation> = {
  sq: {
    nav: {
      home: "Ballina",
      about: "Rreth Nesh",
      products: "Produktet",
      solutions: "Zgjidhjet",
      services: "Sherbimet",
      contact: "Kontakt",
      search: "Kerkim",
      categories: "Kategorite",
      whatsapp: "WhatsApp",
      contactUs: "Na Kontaktoni",
      language: "Gjuha",
      languageLabel: "Zgjidh gjuhen",
    },
    hero: {
      badge: "Distributor dhe perfaqesues zyrtar ne Shqiperi",
      title: "LIDER GLOBAL NE INDUSTRINE E TUBACIONEVE",
      description:
        "Inxhinieruar per performance superiore dhe besueshmeri afatgjate. Sisteme tubacionesh me teknologji gjermane per ndertim, industri, ngrohje dhe ftohje.",
      productsCta: "Shiko produktet",
      phoneCta: "Konsultim me telefon",
      warranty: "15 vite garanci",
      quality: "Cilesi gjermane per projekte serioze.",
      stats: {
        "Vite eksperience": "Vite eksperience",
        "Vite garanci": "Vite garanci",
        Projekte: "Projekte",
      },
    },
    solutions: {
      eyebrow: "Zgjidhje Produktesh",
      title: "Zgjidhje te Vecuara",
      subtitle: "Eksploroni sistemet tona premium te tubacioneve dhe sherbimet.",
      learnMore: "Shiko me shume",
    },
    video: {
      eyebrow: "Video prezantuese",
      title: "Shihni logjiken e sistemit pas aquatherm.",
      description:
        "Nje prezantim vizual i ekosistemit te produkteve, logjikes se instalimit dhe vleres inxhinierike pas sistemeve premium te tubacioneve prej polipropileni.",
      cta: "Eksploro zgjidhjet",
    },
    footer: {
      badge: "Konsultim teknik",
      title: "Zgjidhni sistemin e duhur per projektin tuaj.",
      description:
        "Ekipi Aquatherm MJ ju ndihmon me orientim teknik, produkte te certifikuara dhe zgjidhje tubacionesh per ndertime serioze.",
      contact: "Na Kontaktoni",
      tagline: "Sisteme Tubacionesh",
      body: "Zgjidhje tubacionesh dhe sisteme teknike per projekte rezidenciale, komerciale dhe industriale ne Shqiperi.",
      warranty: "15 vite garanci",
      german: "Teknologji gjermane",
      phone: "Telefon",
      email: "Email",
      showroom: "Showroom",
      service: "Sherbim",
      serviceText:
        "Konsultim teknik dhe asistence per zgjedhjen e sistemeve per projektin tuaj.",
      rights: "Te gjitha te drejtat e rezervuara.",
      privacy: "Privatesia",
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      products: "Products",
      solutions: "Solutions",
      services: "Services",
      contact: "Contact",
      search: "Search",
      categories: "Categories",
      whatsapp: "WhatsApp",
      contactUs: "Contact Us",
      language: "Language",
      languageLabel: "Select language",
    },
    hero: {
      badge: "Official distributor and representative in Albania",
      title: "GLOBAL LEADER IN PIPING SYSTEMS",
      description:
        "Engineered for superior performance and long-term reliability. German-technology piping systems for construction, industry, heating and cooling.",
      productsCta: "View products",
      phoneCta: "Phone consultation",
      warranty: "15 year warranty",
      quality: "German quality for serious projects.",
      stats: {
        "Vite eksperience": "Years experience",
        "Vite garanci": "Years warranty",
        Projekte: "Projects",
      },
    },
    solutions: {
      eyebrow: "Product Solutions",
      title: "Featured Solutions",
      subtitle: "Explore our premium piping systems and services.",
      learnMore: "Learn More",
    },
    video: {
      eyebrow: "Video showcase",
      title: "See the system thinking behind aquatherm.",
      description:
        "A cinematic look at the product ecosystem, installation logic and engineering value behind premium polypropylene piping systems.",
      cta: "Explore solutions",
    },
    footer: {
      badge: "Technical consultation",
      title: "Choose the right system for your project.",
      description:
        "The Aquatherm MJ team supports you with technical guidance, certified products and piping solutions for serious construction.",
      contact: "Contact Us",
      tagline: "Piping Systems",
      body: "Piping and technical system solutions for residential, commercial and industrial projects in Albania.",
      warranty: "15 year warranty",
      german: "German technology",
      phone: "Phone",
      email: "Email",
      showroom: "Showroom",
      service: "Service",
      serviceText:
        "Technical consultation and assistance choosing the right systems for your project.",
      rights: "All rights reserved.",
      privacy: "Privacy",
    },
  },
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("sq");

  useEffect(() => {
    const id = window.setTimeout(() => {
      const stored = window.localStorage.getItem("aquatherm-language");
      if (stored === "sq" || stored === "en") {
        setLanguageState(stored);
        document.documentElement.lang = stored;
      }
    }, 0);

    return () => window.clearTimeout(id);
  }, []);

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    window.localStorage.setItem("aquatherm-language", nextLanguage);
    document.documentElement.lang = nextLanguage;
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage: () => setLanguage(language === "sq" ? "en" : "sq"),
      t: dictionary[language],
    }),
    [language],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
