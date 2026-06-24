import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HeroParallax } from "@/components/sections/HeroParallax";
import { VideoHero } from "@/components/sections/VideoHero";
import { ProductBento } from "@/components/sections/ProductBento";
import { FAQSection } from "@/components/sections/FAQSection";
import { getFeaturedProducts } from "@/lib/data/products";
import { siteConfig, type Locale } from "@/lib/site";
import { organizationSchema, videoSchema, faqSchema } from "@/lib/schema";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      languages: {
        es: `${siteConfig.url}/es`,
        en: `${siteConfig.url}/en`,
        nl: `${siteConfig.url}/nl`,
      },
    },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations();
  const loc = locale as Locale;
  const featured = getFeaturedProducts();

  const faqItems = [
    { question: t("faq.q1"), answer: t("faq.a1") },
    { question: t("faq.q2"), answer: t("faq.a2") },
    { question: t("faq.q3"), answer: t("faq.a3") },
  ];

  const schemas = [
    organizationSchema(loc),
    videoSchema({
      title: t("video.title"),
      description: t("video.summary"),
      thumbnailUrl: `https://i.ytimg.com/vi/${siteConfig.youtubeId}/maxresdefault.jpg`,
      embedUrl: `https://www.youtube-nocookie.com/embed/${siteConfig.youtubeId}`,
      uploadDate: "2026-01-15",
    }),
    faqSchema(faqItems),
  ];

  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <HeroParallax
        sectionId="marbella"
        youtubeId={siteConfig.heroYoutubeId}
        poster={`https://i.ytimg.com/vi/${siteConfig.heroYoutubeId}/maxresdefault.jpg`}
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        subtitle={t("hero.subtitle")}
        ctaShop={t("hero.ctaShop")}
        ctaDealers={t("hero.ctaDealers")}
        reserveEyebrow={t("hero.reserveEyebrow")}
        reserveTitle={t("hero.reserveTitle")}
        reserveBody={t("hero.reserveBody")}
        ctaReserve={t("hero.ctaReserve")}
        scrollHint={t("hero.scroll")}
        ctaDealersHref="#activities"
        startSeconds={12}
      />

      <section className="bg-fog py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-20 md:items-center">
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-terra">
                {t("dealers.title")}
              </p>
              <h2 className="text-5xl font-bold leading-[1.05] tracking-tight text-signal md:text-6xl lg:text-7xl">
                {t("dealers.ctaHeadline")}
              </h2>
            </div>
            <div className="flex flex-col gap-6">
              <p className="text-lg leading-relaxed text-ink/70 md:text-xl">
                {t("dealers.ctaBody")}
              </p>
              <div>
                <a
                  href={`/${locale}/dealers`}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-sm font-semibold uppercase tracking-widest text-fog transition-opacity hover:opacity-75"
                >
                  {t("dealers.ctaButton")}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HeroParallax
        sectionId="dolomites"
        youtubeId={siteConfig.dolomitesHeroYoutubeId}
        poster={`https://i.ytimg.com/vi/${siteConfig.dolomitesHeroYoutubeId}/maxresdefault.jpg`}
        eyebrow={t("dolomitesHero.eyebrow")}
        title={t("dolomitesHero.title")}
        subtitle={t("dolomitesHero.subtitle")}
        ctaShop={t("dolomitesHero.ctaShop")}
        ctaDealers={t("dolomitesHero.ctaDealers")}
        reserveEyebrow={t("dolomitesHero.reserveEyebrow")}
        reserveTitle={t("dolomitesHero.reserveTitle")}
        reserveBody={t("dolomitesHero.reserveBody")}
        ctaReserve={t("dolomitesHero.ctaReserve")}
        scrollHint={t("dolomitesHero.scroll")}
        ctaDealersHref="#activities"
        titleLevel="h2"
      />

      <div id="activities">
        <ProductBento
          products={featured}
          locale={loc}
          title={t("products.featured")}
          buyLabel={t("products.buyNow")}
          dealerLabel={t("products.findDealer")}
          fromLabel={t("products.from")}
        />
      </div>

      <VideoHero
        youtubeId={siteConfig.youtubeId}
        title={t("video.title")}
        summary={t("video.summary")}
        transcript={t("video.transcript")}
      />

      <FAQSection title={t("faq.title")} items={faqItems} />

      <section className="overflow-hidden border-y border-black/8 bg-fog py-8">
        <div className="flex w-max animate-[marquee_30s_linear_infinite] gap-16 px-8 text-sm uppercase tracking-[0.3em] text-ink/25">
          {[...Array(2)].map((_, set) =>
            ["Alpine Journal", "Outdoor Gear", "Summit Mag", "Trail Review", "Mountain Weekly"].map(
              (name) => (
                <span key={`${set}-${name}`}>{name}</span>
              ),
            ),
          )}
        </div>
      </section>
    </>
  );
}
