import { products, siteContent } from "@/lib/content";
import { getPrimaryEmail, getPrimaryPhone } from "@/services/contact";

export function StructuredData() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: siteContent.site.name,
      url: "https://aquatherm-mj-modern.vercel.app",
      email: getPrimaryEmail(),
      telephone: getPrimaryPhone(),
      address: {
        "@type": "PostalAddress",
        addressCountry: "AL",
        addressLocality: "Tirane",
        streetAddress: "Rruga e Kavajes, Qendra CONDOR",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Aquatherm MJ products",
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          name: product.title,
          description: product.description,
          category: product.category,
          image: product.image,
        },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
