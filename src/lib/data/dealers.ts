import type { Locale } from "@/lib/site";

export type Dealer = {
  slug: string;
  name: string;
  city: string;
  country: Record<Locale, string>;
  lat: number;
  lng: number;
  website: string;
};

export const dealers: Dealer[] = [
  {
    slug: "montana-bcn",
    name: "Montaña Barcelona",
    city: "Barcelona",
    country: { es: "España", en: "Spain", nl: "Spanje" },
    lat: 41.3874,
    lng: 2.1686,
    website: "https://example.com",
  },
  {
    slug: "alpine-gear-madrid",
    name: "Alpine Gear Madrid",
    city: "Madrid",
    country: { es: "España", en: "Spain", nl: "Spanje" },
    lat: 40.4168,
    lng: -3.7038,
    website: "https://example.com",
  },
  {
    slug: "peak-outdoor-lyon",
    name: "Peak Outdoor Lyon",
    city: "Lyon",
    country: { es: "Francia", en: "France", nl: "Frankrijk" },
    lat: 45.764,
    lng: 4.8357,
    website: "https://example.com",
  },
  {
    slug: "summit-supply-london",
    name: "Summit Supply London",
    city: "London",
    country: { es: "Reino Unido", en: "United Kingdom", nl: "Verenigd Koninkrijk" },
    lat: 51.5074,
    lng: -0.1278,
    website: "https://example.com",
  },
];
