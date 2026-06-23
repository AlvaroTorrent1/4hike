import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { guides } from "@/lib/data/guides";
import type { Locale } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "guides" });
  return { title: `${t("title")} | 4hike`, description: t("subtitle") };
}

export default async function GuidesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("guides");
  const loc = locale as Locale;

  return (
    <div className="section-padding mx-auto max-w-7xl px-6">
      <header className="reveal-on-scroll mb-16 max-w-2xl">
        <h1 className="font-display text-4xl font-semibold md:text-5xl">
          {t("title")}
        </h1>
        <p className="mt-4 text-lg text-summit/70">{t("subtitle")}</p>
      </header>

      <div className="grid gap-8 md:grid-cols-2">
        {guides.map((guide) => (
          <article
            key={guide.slug}
            className="reveal-on-scroll group overflow-hidden rounded-2xl border border-white/10"
          >
            <Link href={`/guias/${guide.slug}`} data-cursor="expand">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={guide.image}
                  alt={guide.title[loc]}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-widest text-signal">
                  {guide.readMinutes} {t("minRead")}
                </p>
                <h2 className="font-display mt-2 text-2xl font-semibold">
                  {guide.title[loc]}
                </h2>
                <p className="mt-3 text-sm text-summit/60 line-clamp-2">
                  {guide.excerpt[loc]}
                </p>
                <span className="mt-4 inline-block text-sm font-medium text-signal">
                  {t("readMore")} →
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
