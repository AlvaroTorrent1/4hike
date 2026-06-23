import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: `${t("title")} | 4hike`, description: t("lead") };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  return (
    <div className="section-padding mx-auto max-w-3xl px-6">
      <h1 className="reveal-on-scroll font-display text-4xl font-semibold md:text-5xl">
        {t("title")}
      </h1>
      <p className="reveal-on-scroll mt-8 text-xl leading-relaxed text-summit/80">
        {t("lead")}
      </p>
      <p className="reveal-on-scroll mt-6 leading-relaxed text-summit/60">
        {t("body")}
      </p>
    </div>
  );
}
