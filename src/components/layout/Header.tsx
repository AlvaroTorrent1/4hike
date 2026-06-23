import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MobileMenu } from "./MobileMenu";

const navItems = [
  { href: "/productos" as const, key: "products" },
  { href: "/dealers" as const, key: "dealers" },
  { href: "/guias" as const, key: "guides" },
  { href: "/sobre-nosotros" as const, key: "about" },
];

export async function Header() {
  const t = await getTranslations("nav");

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-black/8 bg-stone/90 backdrop-blur-md"
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 md:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight text-ink"
          data-cursor="expand"
        >
          4hike
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink/70 transition-colors hover:text-ink"
              data-cursor="expand"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <LocaleSwitcher />
          <Link
            href="/productos"
            className="btn-primary hidden text-sm sm:inline-block"
            data-cursor="expand"
          >
            Shop
          </Link>
          <MobileMenu navItems={navItems.map((i) => ({ ...i, label: t(i.key) }))} />
        </div>
      </div>
    </header>
  );
}
