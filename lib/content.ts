import alcaProductsJson from "@/data/content/alca-products.json";
import catalogsJson from "@/data/content/catalogs.json";
import categoriesJson from "@/data/content/categories.json";
import featuresJson from "@/data/content/features.json";
import notableProjectsJson from "@/data/content/notable-projects.json";
import partnersJson from "@/data/content/partners.json";
import productsJson from "@/data/content/products.json";
import projectsJson from "@/data/content/projects.json";
import siteJson from "@/data/content/site.json";
import type {
  Category,
  AlcaProduct,
  Catalog,
  Feature,
  Partner,
  Product,
  Project,
  SiteContent,
} from "@/types/content";

export const siteContent = siteJson as SiteContent;
export const products = productsJson as Product[];
export const categories = categoriesJson as Category[];
export const alcaProducts = alcaProductsJson as AlcaProduct[];
export const catalogs = catalogsJson as Catalog[];
export const projects = projectsJson as Project[];
export const notableProjects = notableProjectsJson as string[];
export const partners = partnersJson as Partner[];
export const features = featuresJson as Feature[];
export const catalogueProducts = products.filter(
  (product) =>
    ![
      "ndertesa-komerciale",
      "sisteme-rezidenciale",
      "aplikime-industriale",
      "mjedise-te-specializuara",
    ].includes(product.slug),
);

export function getSection(id: string) {
  return siteContent.sections.find((section) => section.id === id);
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getProductsByCategory(slug: string) {
  const category = getCategory(slug);
  if (!category) return [];
  return products.filter((product) => product.category === category.title);
}

export function getSearchResults(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];

  return products.filter((product) =>
    [product.title, product.category, product.description]
      .join(" ")
      .toLowerCase()
      .includes(normalized),
  );
}
