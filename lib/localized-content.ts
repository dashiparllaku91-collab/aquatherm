import type { Catalog, Category, Feature, Product, Project } from "@/types/content";
import type { Language } from "@/components/i18n/language-provider";

const categoryMap = {
  "sisteme-tubacionesh": {
    en: {
      title: "Piping Systems",
      description: "Aquatherm products and solutions for professional installations.",
    },
  },
} as const;

const productMap = {
  "sisteme-tubacionesh-pp-r": {
    en: {
      title: "PP-R Piping Systems",
      description:
        "Advanced polypropylene piping for drinking water and HVAC applications with strong temperature resistance.",
    },
  },
  "rakorderi-industriale": {
    en: {
      title: "Industrial Fittings",
      description:
        "High-performance fittings designed for demanding industrial environments.",
    },
  },
  "valvola-kontrolli": {
    en: {
      title: "Control Valves",
      description:
        "Precision-engineered valves for flow control and system management.",
    },
  },
  "sisteme-speciale": {
    en: {
      title: "Special Systems",
      description:
        "Tailored solutions for unique applications and challenging environments.",
    },
  },
  "ndertesa-komerciale": {
    en: {
      title: "Commercial Buildings",
      description:
        "Complete piping solutions for offices, hotels, shopping centers and commercial complexes, built for reliable performance and low maintenance.",
    },
  },
  "sisteme-rezidenciale": {
    en: {
      title: "Residential Systems",
      description:
        "Innovative piping solutions for individual homes and multi-unit residences, designed for long-term reliability and easy installation.",
    },
  },
  "aplikime-industriale": {
    en: {
      title: "Industrial Applications",
      description:
        "Industrial piping systems engineered to perform in extreme production, chemical processing and other complex industrial environments.",
    },
  },
  "mjedise-te-specializuara": {
    en: {
      title: "Specialized Environments",
      description:
        "Customized piping solutions for data centers, healthcare institutions and other environments with specific requirements and regulations.",
    },
  },
} as const;

const featureMap = {
  "Eficent ne Energji": {
    en: {
      title: "Energy Efficient",
      description:
        "Superior insulation properties reduce energy loss and operational costs by up to 40%.",
      metric: "40% energy savings",
    },
  },
  "Rezistent ndaj Korrozionit": {
    en: {
      title: "Corrosion Resistant",
      description:
        "Engineered to withstand corrosive environments for a long service life.",
      metric: "15-year warranty",
    },
  },
  "Miqesor ndaj Mjedisit": {
    en: {
      title: "Environmentally Friendly",
      description:
        "Made from sustainable materials with a reduced carbon footprint.",
      metric: "100% recyclable",
    },
  },
  "Instalim i Lehte": {
    en: {
      title: "Easy Installation",
      description:
        "Advanced heat-fusion joining supports faster and safer installation.",
      metric: "50% faster",
    },
  },
} as const;

const projectMap = {
  "condor-center-tirane": {
    en: {
      description:
        "A modern office complex with advanced HVAC systems and drinking water piping.",
    },
  },
  "park-life-residence": {
    en: {
      description:
        "A luxury residential complex with full hydrosanitary systems and underfloor heating.",
    },
  },
  "green-coast-resort": {
    en: {
      description:
        "A premium resort with complex piping systems for pools and spa environments.",
    },
  },
} as const;

const catalogMap = {
  "Aquatherm Parts Guide": {
    en: {
      description:
        "A detailed guide to Aquatherm parts and components, with technical specifications and product codes.",
      title: "Aquatherm Parts Guide",
    },
  },
  "Aquatherm Design Guide": {
    en: {
      description:
        "A complete guide covering design principles and best practices for piping systems.",
      title: "Aquatherm Design Guide",
    },
  },
  "Katalogu Teknik": {
    en: {
      description:
        "A detailed technical catalog for Aquatherm piping systems with core specifications.",
      title: "Technical Catalog",
    },
  },
} as const;

export function getLocalizedCategory(language: Language, category: Category): Category {
  if (language === "sq") return category;
  const translated = categoryMap[category.slug as keyof typeof categoryMap]?.en;
  return translated ? { ...category, ...translated } : category;
}

export function getLocalizedProduct(language: Language, product: Product): Product {
  if (language === "sq") return product;
  const translated = productMap[product.slug as keyof typeof productMap]?.en;
  const category = getLocalizedCategory(language, {
    title: product.category,
    slug: "sisteme-tubacionesh",
    description: "",
  });

  return translated
    ? { ...product, ...translated, category: category.title }
    : { ...product, category: category.title };
}

export function getLocalizedFeature(language: Language, feature: Feature): Feature {
  if (language === "sq") return feature;
  const translated = featureMap[feature.title as keyof typeof featureMap]?.en;
  return translated ? { ...feature, ...translated } : feature;
}

export function getLocalizedProject(language: Language, project: Project): Project {
  if (language === "sq") return project;
  const translated = projectMap[project.slug as keyof typeof projectMap]?.en;
  return translated ? { ...project, ...translated } : project;
}

export function getLocalizedCatalog(language: Language, catalog: Catalog): Catalog {
  if (language === "sq") return catalog;
  const translated = catalogMap[catalog.title as keyof typeof catalogMap]?.en;
  return translated ? { ...catalog, ...translated } : catalog;
}
