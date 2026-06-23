import type { MetadataRoute } from "next";
import { products } from "@/lib/data/products";
import { guides } from "@/lib/data/guides";
import { siteConfig } from "@/lib/site";
import { routing } from "@/i18n/routing";

const locales = routing.locales;

const staticPaths = [
  "",
  "/productos",
  "/dealers",
  "/guias",
  "/sobre-nosotros",
  "/contacto",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${base}/${locale}${path}`,
        lastModified: new Date(),
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${base}/${l}${path}`]),
          ),
        },
      });
    }

    for (const product of products) {
      entries.push({
        url: `${base}/${locale}/productos/${product.slug}`,
        lastModified: new Date(),
      });
    }

    for (const guide of guides) {
      entries.push({
        url: `${base}/${locale}/guias/${guide.slug}`,
        lastModified: new Date(guide.publishedAt),
      });
    }
  }

  return entries;
}
