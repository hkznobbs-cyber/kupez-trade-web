"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, BadgeCheck, FileCheck2, ShieldCheck } from "lucide-react";
import { AmbientMeshBackground } from "@/components/ui/AmbientMeshBackground";
import { CONTACT } from "@/lib/constants";

const signalIcons = [BadgeCheck, ShieldCheck, FileCheck2];
const signalKeys = ["audit", "customs", "nds"] as const;

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="section-navy relative min-h-[calc(100svh-4rem)] overflow-hidden border-b border-slate-800/70">
      <AmbientMeshBackground />
      <div className="hero-vignette" aria-hidden />
      <div className="hero-divider" aria-hidden />
      <div className="hero-editorial-grid" aria-hidden />

      <div className="container relative mx-auto flex min-h-[calc(100svh-4rem)] flex-col justify-between px-4 pb-8 pt-20 md:pb-10 md:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-6xl"
        >
          <div className="mb-10 flex items-center gap-3 text-sm text-accent-gold/80">
            <span className="h-px w-8 bg-accent-gold/50" />
            {t("eyebrow")}
          </div>
          <h1 className="text-balance max-w-6xl text-5xl font-semibold leading-[0.95] text-slate-50 sm:text-6xl md:text-7xl lg:text-[6.5rem]">
            {t("title")}
          </h1>
          <div className="mt-8 grid gap-8 border-t border-slate-800/80 pt-6 md:grid-cols-[1fr_1fr] md:gap-14 lg:max-w-5xl">
            <h2 className="text-xl font-medium text-slate-200 md:text-2xl">{t("subtitle")}</h2>
            <p className="max-w-xl text-sm leading-relaxed text-slate-400 md:text-base">
              {t("description")}
            </p>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href={CONTACT.telegram.community.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center border border-accent-gold/35 bg-accent-gold/[0.08] px-5 py-3.5 text-sm font-semibold text-slate-100 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-accent-gold/60 hover:bg-accent-gold/[0.13] hover:shadow-lg hover:shadow-accent-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/50 focus-visible:ring-offset-2 focus-visible:ring-offset-ocean-deep"
            >
              {t("cta")}
              <ArrowUpRight className="ml-2 h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#risk-solutions"
              className="inline-flex items-center gap-2 text-sm text-slate-400 transition-all duration-300 ease-out hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/50"
            >
              {t("explore")}
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="mt-16 grid border-l border-t border-slate-800/80 sm:grid-cols-3"
        >
          {signalKeys.map((key, index) => {
            const Icon = signalIcons[index];
            return (
              <div
                key={key}
                className="group flex min-h-20 items-center gap-4 border-b border-r border-slate-800/80 bg-slate-950/20 px-5 py-4 backdrop-blur-sm transition-all duration-300 ease-out hover:border-accent-gold/35 hover:bg-slate-900/50"
              >
                <Icon className="h-5 w-5 text-slate-500 transition-all duration-300 ease-out group-hover:text-accent-gold" strokeWidth={1.5} />
                <span className="text-sm text-slate-300">{t(`signals.${key}`)}</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
