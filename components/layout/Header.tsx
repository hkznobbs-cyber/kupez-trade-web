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
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto flex h-[72px] items-center justify-between px-6 lg:px-8">
        <Link href="/" className="group flex flex-col">
          <span className="text-lg font-semibold tracking-tight text-zinc-50">
            {brand("primary")}
            <span className="ml-1 font-normal text-zinc-400">{brand("secondary")}</span>
          </span>
          <span className="h-px w-0 bg-emerald-400/60 transition-all duration-200 ease-out group-hover:w-full" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative text-sm font-medium transition-all duration-200 ease-out after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-emerald-400/70 after:transition-all after:duration-200 after:ease-out hover:after:w-full",
                pathname === item.href
                  ? "text-zinc-200 after:w-full"
                  : "text-zinc-400 hover:text-zinc-200"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-0.5 rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-0.5 sm:flex">
            {routing.locales.map((locale) => (
              <Link
                key={locale}
                href={pathname}
                locale={locale}
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-semibold transition-all",
                  currentLocale === locale
                    ? "bg-zinc-800 text-zinc-50"
                    : "text-zinc-500 hover:text-zinc-300"
                )}
              >
                {localeLabels[locale]}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="rounded-xl p-2 text-zinc-300 transition hover:bg-zinc-800 md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <nav
        className={cn(
          "border-t border-zinc-800/80 bg-zinc-900/95 px-4 py-4 backdrop-blur-xl md:hidden",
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
                  pathname === item.href ? "text-zinc-200" : "text-zinc-400"
              )}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-2 flex gap-2 border-t border-zinc-800 pt-3">
            {routing.locales.map((locale) => (
              <Link
                key={locale}
                href={pathname}
                locale={locale}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-semibold",
                  currentLocale === locale
                      ? "bg-zinc-800 text-zinc-200"
                      : "text-zinc-500"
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
