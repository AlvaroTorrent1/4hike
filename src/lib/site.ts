export const siteConfig = {
  name: "4hike",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://4hike.com",
  heroYoutubeId: "OB-0uRKs8vs",
  dolomitesHeroYoutubeId: "BTMjD7_evjE",
  youtubeId: "jLGHCGHVB7I",
  email: "hola@4hike.com",
} as const;

export type Locale = "es" | "en" | "nl";

export function localized<T extends Record<Locale, string>>(
  obj: T,
  locale: Locale,
): string {
  return obj[locale];
}
