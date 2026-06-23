import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { products } from "@/lib/data/products";
import type { Locale } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "products" });
  return { title: `${t("title")} | 4hike`, description: t("subtitle") };
}

export default async function ProductsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("products");
  const loc = locale as Locale;

  return (
    <div className="section-padding mx-auto max-w-7xl px-6">
      <header className="reveal-on-scroll mb-16 max-w-2xl">
        <h1 className="font-display text-4xl font-semibold md:text-5xl">
          {t("title")}
        </h1>
        <p className="mt-4 text-lg text-summit/70">{t("subtitle")}</p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <article
            key={product.slug}
            className="reveal-on-scroll group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]"
          >
            <Link href={`/productos/${product.slug}`} data-cursor="expand">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name[loc]}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5">
                <h2 className="font-display text-xl font-semibold">
                  {product.name[loc]}
                </h2>
                <p className="mt-2 text-sm text-summit/60 line-clamp-2">
                  {product.tagline[loc]}
                </p>
                <p className="mt-4 text-sm font-medium text-signal">
                  {t("from")} {product.price}€
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
