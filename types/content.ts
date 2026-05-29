export type ImportedImage = {
  source: string;
  local: string | null;
  contentType?: string;
  bytes?: number;
  error?: string;
};

export type Product = {
  title: string;
  slug: string;
  category: string;
  description: string;
  image: string | null;
  sourceImage?: string | null;
  specs: string[];
};

export type Category = {
  title: string;
  slug: string;
  description: string;
};

export type Project = {
  title: string;
  slug: string;
  location: string;
  description: string;
  type: string;
  accent: "emerald" | "sky" | "violet";
};

export type Partner = {
  name: string;
  href: string;
  logo: string;
};

export type Feature = {
  title: string;
  description: string;
  metric: string;
  icon: "zap" | "shield" | "leaf" | "settings";
  accent: "emerald" | "sky" | "violet";
};

export type AlcaProduct = {
  title: string;
  slug: string;
  brand: string;
  description: string;
  features: string[];
};

export type Catalog = {
  title: string;
  description: string;
  meta: string;
  edition: string;
  href: string;
  accent: "emerald" | "sky" | "violet";
  icon: "tools" | "drafting" | "cogs";
};

export type ContentSection = {
  id: string;
  title: string;
  text: string[];
  bullets: string[];
};

export type ImportedPage = {
  url: string;
  path: string;
  title: string;
  description: string;
  headings: string[];
  sections: ContentSection[];
  links: string[];
  images: string[];
  excerpt: string;
};

export type ContactInfo = {
  phones: string[];
  emails: string[];
  addresses: string[];
};

export type SiteContent = {
  importedAt: string;
  source: string;
  site: {
    name: string;
    legalName: string;
    tagline: string;
    description: string;
    locale: string;
  };
  contact: ContactInfo;
  navigation: { label: string; href: string }[];
  pages: ImportedPage[];
  sections: ContentSection[];
  categories: Category[];
  products: Product[];
  services: {
    title: string;
    slug: string;
    description: string;
    image: string | null;
    href: string | null;
  }[];
  images: ImportedImage[];
  stats: { label: string; value: string }[];
};
