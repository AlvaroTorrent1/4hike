"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (next: string) => {
    router.replace(pathname, { locale: next });
  };

  return (
    <div className="flex gap-0.5 text-xs">
      {routing.locales.map((l, i) => (
        <button
          key={l}
          type="button"
          onClick={() => switchLocale(l)}
          className={`px-2 py-1 uppercase tracking-wide transition-colors ${
            locale === l
              ? "font-semibold text-ink"
              : "text-ink/40 hover:text-ink/70"
          }${i < routing.locales.length - 1 ? " border-r border-black/15" : ""}`}
          aria-label={`Switch to ${l}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
