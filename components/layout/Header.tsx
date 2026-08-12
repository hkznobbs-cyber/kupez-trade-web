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
  const brand = useTranslations("brand");
  const pathname = usePathname();
  const currentLocale = useLocale() as Locale;
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: t("home") },
    { href: "/services", label: t("services") },
    { href: "/compliance", label: t("compliance") },
    { href: "/contact", label: t("contact") },
  ] as const;

  return (
    <header className="glass-header">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="group flex flex-col">
          <span className="text-lg font-bold tracking-tight text-white">
            {brand("primary")}
            <span className="ml-1 font-normal text-slate-400">{brand("secondary")}</span>
          </span>
          <span className="h-px w-0 bg-gradient-to-r from-accent-gold/40 to-transparent transition-all duration-300 ease-out group-hover:w-full" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative text-sm font-medium transition-all duration-300 ease-out after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-accent-gold/30 after:transition-all after:duration-300 after:ease-out hover:after:w-full",
                pathname === item.href
                  ? "text-slate-200 after:w-full"
                  : "text-slate-400 hover:text-slate-200"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-0.5 rounded-lg border border-slate-700/60 bg-slate-800/50 p-0.5 backdrop-blur-sm sm:flex">
            {routing.locales.map((locale) => (
              <Link
                key={locale}
                href={pathname}
                locale={locale}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-semibold transition-all",
                  currentLocale === locale
                    ? "bg-white/[0.08] text-slate-200"
                    : "text-slate-500 hover:text-slate-300"
                )}
              >
                {localeLabels[locale]}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-slate-300 transition hover:bg-slate-800/60 md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <nav
        className={cn(
          "border-t border-slate-800/80 bg-slate-900/95 px-4 py-4 backdrop-blur-md md:hidden",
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
                  pathname === item.href ? "text-slate-200" : "text-slate-400"
              )}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-2 flex gap-2 border-t border-slate-800 pt-3">
            {routing.locales.map((locale) => (
              <Link
                key={locale}
                href={pathname}
                locale={locale}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-semibold",
                  currentLocale === locale
                      ? "bg-white/[0.08] text-slate-200"
                      : "text-slate-500"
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
