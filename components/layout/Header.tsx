"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { SectionLink } from "@/components/ui/SectionLink";
import { routing, type Locale } from "@/i18n/routing";
import { CONTACT, SECTIONS } from "@/lib/constants";
import { cn } from "@/lib/utils";

const LOCALE_LABELS: Record<Locale, string> = { ru: "RU", zh: "中文", en: "EN" };

export function Header() {
  const t = useTranslations("nav");
  const brand = useTranslations("brand");
  const current = useLocale() as Locale;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 320 && y > last + 4 ? true : y < last - 4 ? false : (prev) => prev);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-out-expo",
          hidden && !open ? "-translate-y-full" : "translate-y-0",
          scrolled && !open ? "border-b border-ink/10 bg-paper/80 backdrop-blur-xl" : "border-b border-transparent"
        )}
      >
        <div className="frame flex h-[72px] items-center justify-between gap-6">
          <SectionLink id="top" className="group flex items-center gap-3" aria-label={brand("name")}>
            <Image
              src={open ? "/brand/emblem-paper.png" : "/brand/emblem-ink.png"}
              alt=""
              width={30}
              height={34}
              priority
              className="h-[34px] w-auto"
            />
            <span className={cn("text-[15px] font-semibold uppercase tracking-[0.34em] transition-colors", open ? "text-paper" : "text-ink")}>
              {brand("wordmark")}
            </span>
          </SectionLink>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {SECTIONS.map((id) => (
              <SectionLink key={id} id={id} className="link-underline text-[13px] font-medium text-ink/80 transition-colors hover:text-ink">
                {t(id)}
              </SectionLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-1 sm:flex" aria-label={t("language")}>
              {routing.locales.map((locale) => (
                <Link
                  key={locale}
                  href={pathname}
                  locale={locale}
                  className={cn(
                    "label rounded-full px-2.5 py-1.5 transition-colors",
                    current === locale ? "bg-ink text-paper" : "text-ink/60 hover:text-ink",
                    open && current !== locale && "text-paper/60 hover:text-paper",
                    open && current === locale && "bg-paper text-ink"
                  )}
                >
                  {LOCALE_LABELS[locale]}
                </Link>
              ))}
            </div>
            <a
              href={CONTACT.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden items-center gap-2 rounded-full bg-ink py-2.5 pl-4 pr-3 text-[13px] font-medium text-paper transition-colors hover:bg-gold md:flex"
            >
              {t("telegram")}
              <Arrow className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={cn("label relative z-10 flex items-center gap-2 py-2 lg:hidden", open ? "text-paper" : "text-ink")}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? t("close") : t("menu")}
              <span className="relative block h-2 w-5">
                <span className={cn("absolute left-0 top-0 h-px w-full bg-current transition-transform duration-500", open && "translate-y-1 rotate-45")} />
                <span className={cn("absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-500", open && "-translate-y-1 -rotate-45")} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink px-[var(--gutter)] pb-10 pt-28 text-paper lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav className="flex flex-1 flex-col gap-2" aria-label="Mobile">
              {SECTIONS.map((id, index) => (
                <motion.div
                  key={id}
                  className="border-b border-paper/10"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + index * 0.06, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <SectionLink id={id} onClick={() => setOpen(false)} className="display flex items-baseline gap-4 py-3 text-5xl">
                    <span className="label text-gold">0{index + 1}</span>
                    {t(id)}
                  </SectionLink>
                </motion.div>
              ))}
            </nav>
            <div className="flex items-center justify-between gap-4">
              <div className="flex gap-1">
                {routing.locales.map((locale) => (
                  <Link
                    key={locale}
                    href={pathname}
                    locale={locale}
                    onClick={() => setOpen(false)}
                    className={cn("label rounded-full px-3 py-2", current === locale ? "bg-paper text-ink" : "text-paper/60")}
                  >
                    {LOCALE_LABELS[locale]}
                  </Link>
                ))}
              </div>
              <a href={CONTACT.telegram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-medium text-ink">
                {t("telegram")} <Arrow />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Arrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}
