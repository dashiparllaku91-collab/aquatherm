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

type PipeSystemDetail = {
  title: string;
  body: string[];
};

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
  pipeSystems: {
    eyebrow: string;
    heroTitle: string;
    imageAlt: string;
    introTitle: string;
    introParagraphs: string[];
    detailsTitle: string;
    details: PipeSystemDetail[];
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
    pipeSystems: {
      eyebrow: "SISTEM",
      heroTitle: "aquatherm pipe systems",
      imageAlt: "Sisteme tubacionesh polipropileni aquatherm jeshile dhe blu",
      introTitle: "AQUATHERM POLYPROPYLENE PIPE SYSTEMS",
      introParagraphs: [
        "Historia e sistemeve te tubacioneve aquatherm filloi ne vitin 1973, kur Gerhard Rosenberg themeloi nje kompani per sisteme ngrohjeje nendysheme me uje te ngrohte. Fillimisht, garazhi dhe bodrumi i pronarit sherbenin si seli dhe ambient prodhimi i kompanise.",
        "Gjate me shume se 40 viteve, aquatherm eshte zhvilluar ne prodhuesin kryesor boteror te sistemeve plastike te tubacioneve prej polipropileni per inxhinieri impiantesh dhe sherbime ndertesash.",
        "Linjat e shumta te produkteve ofrojne zgjidhje superiore per uje te pijshem, sisteme ngrohjeje, sisteme zjarrfikese, teknologji kondicionimi dhe ftohjeje, si edhe sisteme ngrohjeje dhe ftohjeje siperfaqesore.",
        "Gama e produkteve permban rreth 17,000 artikuj ne gjashte linja produktesh. Falë vetive te vecanta te materialit, sistemet aquatherm dallohen per mundesite e shumta te aplikimit ne instalime te reja, riparime dhe rinovime.",
      ],
      detailsTitle: "AQUATHERM PIPE SYSTEMS",
      details: [
        {
          title: "Karakteristikat",
          body: [
            "Sistemet e tubacioneve prej polipropileni aquatherm ndalojne demtimet nga korrozioni. Te gjitha materialet jane rezistente ndaj korrozionit dhe kane zhurme me te ulet te rrjedhjes krahasuar me tubat metalike. Tubat aquatherm jane opake, ndaj nuk ka rrezik te formimit te algave.",
          ],
        },
        {
          title: "Instalimi",
          body: [
            "Tubat dhe rakorderite aquatherm lidhen me saldim termik, duke krijuar nje njesi homogjene dhe te bashkuar pa rruge rrjedhjeje. Lidhjet me saldim termik jane me te forta se vete tubi dhe ofrojne siguri afatgjate ne pikat kritike te sistemit.",
            "Nje saldim aquatherm i kryer si duhet krijon nje lidhje te perhershme dhe te papershkueshme. Nje tub aquatherm me diameter te jashtem 20 mm mund te saldohet termikisht ne vetem 5 sekonda.",
            "Lidhjet e tubave aquatherm mund te testohen me presion hidraulik ose te vihen ne pune menjehere pas saldimit, pa kohe pritjeje.",
          ],
        },
        {
          title: "Cilesia",
          body: [
            "Cilesia eshte shume e rendesishme per aquatherm. Kjo reflektohet ne certifikimet kombetare dhe nderkombetare, si edhe ne nivelin e larte te kenaqesise se klienteve, instaluesve dhe inxhiniereve.",
          ],
        },
        {
          title: "Garancia",
          body: [
            "Falë cilesise se larte te produktit, aquatherm ofron garanci 10-vjecare per te gjithe tubat dhe rakorderite, ne vend te 2 viteve te aplikueshme sipas ligjit gjerman. Periudha e zgjatur e garancise mbulohet nga nje police sigurimi gjitheperfshirese.",
          ],
        },
        {
          title: "Avantazhi i cmimit",
          body: [
            "aquatherm ofron sisteme tubacionesh te qendrueshme dhe me cilesi te larte me nje raport optimal cmim / performance.",
          ],
        },
      ],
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
    pipeSystems: {
      eyebrow: "SYSTEM",
      heroTitle: "aquatherm pipe systems",
      imageAlt: "Aquatherm green and blue polypropylene pipe systems",
      introTitle: "AQUATHERM POLYPROPYLENE PIPE SYSTEMS",
      introParagraphs: [
        "The history of the aquatherm pipe systems began in 1973 when Gerhard Rosenberg founded a company for warm water underfloor heating systems. Initially, the owner's garage and basement served as the company's headquarters and production facility.",
        "In the past more than 40 years, aquatherm has developed into the world's leading manufacturer of plastic pipe systems made of polypropylene for plant engineering and building services.",
        "The numerous product lines provide superior solutions in potable water applications, heating systems, fire sprinkler systems, air conditioning and refrigeration technology, as well as in surface heating and cooling systems.",
        "The product range comprises almost 17,000 articles in six product lines. Due to their special material properties, the aquatherm pipe systems convince by their diverse application possibilities in new installation, repair and renovation.",
      ],
      detailsTitle: "AQUATHERM PIPE SYSTEMS",
      details: [
        {
          title: "Characteristics",
          body: [
            "aquatherm polypropylene pipe systems stop corrosion damages. All materials are corrosion-resistant and have reduced flow noise compared to metallic pipes. aquatherm pipes are opaque, so there is no risk of algae formation.",
          ],
        },
        {
          title: "Installation",
          body: [
            "aquatherm pipes and fittings are connected by heat fusion, which creates a homogeneous, cohesive unit with no leak paths. Heat fusion connections are stronger than the pipe itself, providing lasting safety at critical points of a piping system.",
            "A properly executed aquatherm fusion creates a permanent leakproof connection. An aquatherm pipe with an outside diameter of 20 mm can be heat fused in only 5 seconds.",
            "aquatherm pipe connections can be hydraulic pressure tested or put into operation directly after their fusion. There are no waiting times.",
          ],
        },
        {
          title: "Quality",
          body: [
            "Quality is very important to aquatherm. This is reflected in national and international certification marks, and in the high satisfaction level of aquatherm customers, installers and engineers.",
          ],
        },
        {
          title: "Warranty",
          body: [
            "Due to the high product quality, aquatherm offers a 10-year warranty on all pipes and fittings instead of the 2 years applicable under German law. The extended warranty period is covered by a comprehensive insurance policy.",
          ],
        },
        {
          title: "Price advantage",
          body: [
            "aquatherm offers high quality, durable piping systems at an optimal price / performance ratio.",
          ],
        },
      ],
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
