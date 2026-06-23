import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { CheckoutButton } from "@/components/ui/CheckoutButton";
import { getProduct, products } from "@/lib/data/products";
import { productSchema } from "@/lib/schema";
import type { Locale } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return products.flatMap((p) =>
    routing.locales.map((locale) => ({ locale, slug: p.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const loc = locale as Locale;
  return {
    title: `${product.name[loc]} | 4hike`,
    description: product.directAnswer[loc],
  };
}

export default async function ProductPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const product = getProduct(slug);
  if (!product) notFound();

  const t = await getTranslations("products");
  const loc = locale as Locale;

  const schema = productSchema({
    name: product.name,
    description: product.description,
    slug: product.slug,
    price: product.price,
    currency: product.currency,
    image: product.image,
    inStock: product.buyOnline,
    locale: loc,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <article className="section-padding mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="reveal-clip relative aspect-square overflow-hidden rounded-2xl">
            <Image
              src={product.image}
              alt={product.name[loc]}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="reveal-on-scroll flex flex-col">
            <p className="text-sm uppercase tracking-widest text-signal">
              {product.category}
            </p>
            <h1 className="font-display mt-2 text-4xl font-semibold md:text-5xl">
              {product.name[loc]}
            </h1>

            <p className="mt-6 rounded-xl border border-signal/20 bg-signal/5 p-4 text-sm leading-relaxed text-summit/90">
              {product.directAnswer[loc]}
            </p>

            <p className="mt-6 text-summit/70 leading-relaxed">
              {product.description[loc]}
            </p>

            <dl className="mt-8 grid gap-3 border-t border-white/10 pt-8">
              {product.specs.map((spec) => (
                <div key={spec.label.es} className="flex justify-between text-sm">
                  <dt className="text-summit/50">{spec.label[loc]}</dt>
                  <dd className="font-medium">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <span className="font-display text-2xl font-semibold">
                {product.price}€
              </span>
              {product.buyOnline ? (
                <CheckoutButton
                  productSlug={product.slug}
                  priceId={product.stripePriceId}
                  label={t("buyNow")}
                />
              ) : (
                <Link
                  href="/dealers"
                  className="btn-shimmer rounded-full px-8 py-3.5 text-sm font-semibold text-rock"
                  data-cursor="expand"
                >
                  {t("findDealer")}
                </Link>
              )}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
