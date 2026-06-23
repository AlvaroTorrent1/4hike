import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function Footer() {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");

  return (
    <footer className="border-t border-black/8 bg-fog">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-display text-2xl font-bold">4hike</p>
            <p className="mt-3 max-w-xs text-sm text-muted leading-relaxed">
              {t("tagline")}
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <p className="mb-2 font-semibold text-ink">{nav("products")}</p>
            <Link href="/dealers" className="text-muted hover:text-ink transition-colors">
              {nav("dealers")}
            </Link>
            <Link href="/guias" className="text-muted hover:text-ink transition-colors">
              {nav("guides")}
            </Link>
            <Link href="/sobre-nosotros" className="text-muted hover:text-ink transition-colors">
              {nav("about")}
            </Link>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <p className="mb-2 font-semibold text-ink">{nav("contact")}</p>
            <Link href="/contacto" className="text-muted hover:text-ink transition-colors">
              {nav("contact")}
            </Link>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-black/8 pt-6 text-xs text-muted">
          <span>© {new Date().getFullYear()} 4hike</span>
          <span>{t("rights")}</span>
        </div>
      </div>
    </footer>
  );
}
