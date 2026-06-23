import { siteConfig, type Locale } from "./site";

export function organizationSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "4hike",
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.svg`,
    description:
      locale === "es"
        ? "Equipamiento y organizacion para aventura de montana"
        : locale === "nl"
          ? "Uitrusting en organisatie voor bergavonturen"
          : "Mountain adventure gear and organization",
    sameAs: [],
  };
}

export function productSchema(product: {
  name: Record<Locale, string>;
  description: Record<Locale, string>;
  slug: string;
  price: number;
  currency: string;
  image: string;
  inStock: boolean;
  locale: Locale;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name[product.locale],
    description: product.description[product.locale],
    image: product.image,
    sku: product.slug,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: product.currency,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `${siteConfig.url}/${product.locale}/productos/${product.slug}`,
    },
  };
}

export function articleSchema(article: {
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  slug: string;
  image: string;
  publishedAt: string;
  locale: Locale;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title[article.locale],
    description: article.excerpt[article.locale],
    image: article.image,
    datePublished: article.publishedAt,
    author: { "@type": "Organization", name: "4hike" },
    publisher: {
      "@type": "Organization",
      name: "4hike",
      logo: { "@type": "ImageObject", url: `${siteConfig.url}/logo.svg` },
    },
  };
}

export function videoSchema(video: {
  title: string;
  description: string;
  thumbnailUrl: string;
  embedUrl: string;
  uploadDate: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: video.thumbnailUrl,
    embedUrl: video.embedUrl,
    uploadDate: video.uploadDate,
    publisher: { "@type": "Organization", name: "4hike" },
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
