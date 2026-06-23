import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Product } from "@/lib/data/products";
import type { Locale } from "@/lib/site";

type Props = {
  products: Product[];
  locale: Locale;
  title: string;
  buyLabel: string;
  dealerLabel: string;
  fromLabel: string;
};

export function ProductBento({ products, locale, title, buyLabel, dealerLabel, fromLabel }: Props) {
  return (
    <section className="section-padding bg-stone">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 className="reveal-on-scroll font-display mb-10 text-3xl font-bold text-ink md:text-4xl">
          {title}
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <article
              key={product.slug}
              className="reveal-on-scroll group overflow-hidden border border-black/8 bg-summit"
              style={{ animationDelay: `${i * 70}ms` }}
            >
              <Link
                href={`/productos/${product.slug}`}
                className="flex h-full flex-col"
                data-cursor="expand"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-fog">
                  <Image
                    src={product.image}
                    alt={product.name[locale]}
                    fill
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-medium uppercase tracking-widest text-muted">
                    {product.category}
                  </p>
                  <h3 className="font-display mt-1 text-lg font-semibold text-ink">
                    {product.name[locale]}
                  </h3>
                  <p className="mt-1 text-sm text-muted line-clamp-2">
                    {product.tagline[locale]}
                  </p>
                  <div className="mt-auto flex items-center justify-between border-t border-black/5 pt-4">
                    <span className="text-sm font-semibold text-ink">
                      {fromLabel} {product.price}€
                    </span>
                    <span className="text-xs font-medium text-signal opacity-0 transition-opacity group-hover:opacity-100">
                      {product.buyOnline ? buyLabel : dealerLabel} →
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
