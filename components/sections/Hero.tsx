"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Building2, Ship } from "lucide-react";
import { CONTACT } from "@/lib/constants";

export function Hero() {
  const t = useTranslations("hero");
  const reduceMotion = useReducedMotion();

  return (
    <section className="surface-dark-band relative overflow-hidden border-b border-slate-200 bg-[var(--color-bg-base)] py-4 text-white sm:py-6 lg:py-8">
      <div className="mx-auto max-w-[1440px] px-0 sm:px-6 lg:px-8">
        <motion.figure
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion ? { duration: 0.18 } : { type: "spring", stiffness: 240, damping: 28, mass: 0.8 }}
          className="relative min-h-[600px] overflow-hidden bg-[var(--color-brand-primary)] shadow-2xl shadow-slate-900/20 sm:min-h-[680px] lg:min-h-[720px]"
        >
          <Image
            src="/images/hero-port.jpg"
            alt={t("imageAlt")}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center saturate-[0.65]"
          />
          <div className="absolute inset-0 bg-[var(--color-brand-primary)]/25" aria-hidden />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-primary)] via-transparent to-[var(--color-brand-primary)]/20" aria-hidden />
          <div className="absolute right-4 top-4 w-[min(250px,calc(100%-2rem))] rounded-lg border border-white/20 bg-[var(--color-brand-primary)] p-4 text-white shadow-xl sm:right-8 sm:top-8 sm:p-5">
            <div className="flex items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-sky-200">
              <span>{t("routeLabel")}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_10px_var(--color-accent-shadow)]" />
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs font-medium">
              <span className="flex items-center gap-1.5"><Building2 className="h-3.5 w-3.5 text-sky-300" />{t("routeFrom")}</span>
              <span className="h-px flex-1 bg-sky-300/50" />
              <Ship className="h-3.5 w-3.5 text-sky-300" />
              <span className="h-px flex-1 bg-sky-300/50" />
              <span>{t("routeTo")}</span>
            </div>
            <p className="mt-2 text-[11px] text-slate-300">{t("routeStatus")}</p>
          </div>
          <div className="absolute bottom-24 right-4 h-20 w-28 overflow-hidden rounded-md border border-white/20 shadow-lg sm:bottom-28 sm:right-8 sm:h-24 sm:w-40">
            <Image src="/images/container-yard.jpg" alt="" fill sizes="144px" className="object-cover saturate-[0.7]" />
          </div>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduceMotion ? { duration: 0.18 } : { type: "spring", stiffness: 220, damping: 28, mass: 0.8, delay: 0.1 }}
            className="hero-copy-panel absolute bottom-0 left-0 max-w-2xl p-6 sm:p-8 lg:p-10"
          >
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-sky-300">{t("eyebrow")}</p>
            <h1 className="cyrillic-display text-balance text-4xl text-white sm:text-5xl lg:text-6xl">{t("title")}</h1>
            <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-slate-200 sm:text-lg">{t("subtitle")}</p>
            <p className="cyrillic-body mt-3 max-w-xl text-sm text-slate-300 md:text-base">{t("description")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={CONTACT.telegram.community.url} target="_blank" rel="noopener noreferrer" className="button-signal group">{t("explore")}<ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} /></a>
            </div>
          </motion.div>
          <figcaption className="absolute bottom-0 right-0 hidden border-t border-white/15 bg-[var(--color-brand-primary)] px-5 py-3 text-xs text-slate-300 lg:block">{t("imageCaption")}</figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
