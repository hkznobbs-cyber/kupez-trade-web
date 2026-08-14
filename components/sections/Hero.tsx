"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CONTACT } from "@/lib/constants";

export function Hero() {
  const t = useTranslations("hero");
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative isolate min-h-[calc(100dvh-72px)] overflow-hidden border-b border-zinc-800/80 bg-zinc-950">
      <div className="site-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden />
      <div className="pointer-events-none absolute -left-40 top-16 h-[26rem] w-[26rem] rounded-full bg-emerald-400/[0.07] blur-[120px]" aria-hidden />

      <div className="max-w-7xl relative mx-auto grid min-h-[calc(100dvh-72px)] items-center gap-6 px-4 pb-6 pt-8 sm:gap-8 sm:pb-10 sm:pt-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-emerald-400/80 sm:mb-6">{t("eyebrow")}</p>
          <h1 className="text-balance text-4xl font-semibold leading-[0.98] tracking-tight text-zinc-50 sm:text-6xl lg:text-7xl">
            {t("title")}
          </h1>
          <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-zinc-200 sm:mt-6 sm:text-lg">{t("subtitle")}</p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:mt-4 md:text-base">{t("description")}</p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-9">
            <a
              href={CONTACT.telegram.community.url}
              target="_blank"
              rel="noopener noreferrer"
              className="button-signal group"
            >
              {t("cta")}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} />
            </a>
            <a href="#risk-solutions" className="button-quiet">
              {t("explore")}
            </a>
          </div>
        </motion.div>

        <motion.figure
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: reduceMotion ? 0 : 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="relative min-h-[190px] overflow-hidden rounded-xl border border-zinc-800/80 sm:min-h-[360px] lg:min-h-[600px]"
        >
          <Image
            src="/images/hero-port.jpg"
            alt={t("imageAlt")}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover object-center saturate-[0.65]"
          />
          <div className="image-shade absolute inset-0" aria-hidden />
          <div className="absolute inset-x-0 bottom-0 border-t border-zinc-800/80 bg-zinc-950/60 px-5 py-4 backdrop-blur-sm sm:px-7">
            <p className="text-sm font-medium text-zinc-100">{t("imageCaption")}</p>
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
