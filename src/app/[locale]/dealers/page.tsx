import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { dealers } from "@/lib/data/dealers";
import type { Locale } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "dealers" });
  return { title: `${t("title")} | 4hike`, description: t("subtitle") };
}

export default async function DealersPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("dealers");
  const loc = locale as Locale;

  return (
    <div className="section-padding mx-auto max-w-7xl px-6">
      <header className="reveal-on-scroll mb-16 max-w-2xl">
        <h1 className="font-display text-4xl font-semibold md:text-5xl">
          {t("title")}
        </h1>
        <p className="mt-4 text-lg text-summit/70">{t("subtitle")}</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {dealers.map((dealer) => (
          <article
            key={dealer.slug}
            className="reveal-on-scroll glass-panel rounded-2xl p-6"
          >
            <h2 className="font-display text-xl font-semibold">
              {dealer.name}
            </h2>
            <p className="mt-1 text-sm text-summit/60">
              {dealer.city}, {dealer.country[loc]}
            </p>
            <p className="mt-2 font-mono text-xs text-summit/40">
              {dealer.lat.toFixed(2)}°, {dealer.lng.toFixed(2)}°
            </p>
            <a
              href={dealer.website}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-signal hover:underline"
              data-cursor="expand"
            >
              {t("visit")} →
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
