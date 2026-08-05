"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const localeLabels: Record<Locale, string> = {
  ru: "RU",
  zh: "中文",
  en: "EN",
};

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const currentLocale = useLocale() as Locale;
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: t("home") },
    { href: "/services", label: t("services") },
    { href: "/categories", label: t("categories") },
    { href: "/compliance", label: t("compliance") },
    { href: "/contact", label: t("contact") },
  ] as const;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy-deep/95 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="group flex flex-col">
          <span className="text-lg font-bold tracking-tight text-white">
            Kupez<span className="font-normal text-slate-300"> Trade</span>
          </span>
          <span className="h-px w-0 bg-gold transition-all group-hover:w-full" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors",
                pathname === item.href
                  ? "text-gold"
                  : "text-slate-300 hover:text-white"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1 rounded-md border border-white/10 p-0.5 sm:flex">
            {routing.locales.map((locale) => (
              <Link
                key={locale}
                href={pathname}
                locale={locale}
                className={cn(
                  "rounded px-2.5 py-1 text-xs font-semibold transition-colors",
                  currentLocale === locale
                    ? "bg-white/10 text-gold"
                    : "text-slate-400 hover:text-white"
                )}
              >
                {localeLabels[locale]}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="rounded-md p-2 text-slate-300 md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <nav
        className={cn(
          "border-t border-white/10 bg-navy-deep px-4 py-4 md:hidden",
          !mobileOpen && "hidden"
        )}
        aria-hidden={!mobileOpen}
      >
        <div className="flex flex-col gap-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "text-sm font-medium",
                pathname === item.href ? "text-gold" : "text-slate-300"
              )}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-2 flex gap-2 border-t border-white/10 pt-3">
            {routing.locales.map((locale) => (
              <Link
                key={locale}
                href={pathname}
                locale={locale}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded px-2.5 py-1 text-xs font-semibold",
                  currentLocale === locale
                    ? "bg-white/10 text-gold"
                    : "text-slate-400"
                )}
              >
                {localeLabels[locale]}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
