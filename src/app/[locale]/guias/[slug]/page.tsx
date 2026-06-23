import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { getGuide, guides } from "@/lib/data/guides";
import { articleSchema } from "@/lib/schema";
import type { Locale } from "@/lib/site";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return guides.flatMap((g) =>
    routing.locales.map((locale) => ({ locale, slug: g.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  const loc = locale as Locale;
  return {
    title: `${guide.title[loc]} | 4hike`,
    description: guide.directAnswer[loc],
  };
}

export default async function GuidePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const guide = getGuide(slug);
  if (!guide) notFound();

  const loc = locale as Locale;

  const schema = articleSchema({
    title: guide.title,
    excerpt: guide.excerpt,
    slug: guide.slug,
    image: guide.image,
    publishedAt: guide.publishedAt,
    locale: loc,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <article>
        <div className="relative h-[50vh] min-h-[320px]">
          <Image
            src={guide.image}
            alt={guide.title[loc]}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-rock to-transparent" />
        </div>

        <div className="section-padding mx-auto max-w-3xl px-6">
          <p className="text-sm text-summit/50">
            {guide.publishedAt} · {guide.readMinutes} min
          </p>
          <h1 className="font-display mt-4 text-4xl font-semibold md:text-5xl">
            {guide.title[loc]}
          </h1>

          <p className="mt-8 rounded-xl border border-white/10 bg-white/[0.02] p-5 text-sm leading-relaxed text-summit/90">
            {guide.directAnswer[loc]}
          </p>

          <div className="prose prose-invert mt-10 max-w-none">
            {guide.body[loc].split("\n\n").map((para, i) => (
              <p key={i} className="mb-6 leading-relaxed text-summit/75">
                {para}
              </p>
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
