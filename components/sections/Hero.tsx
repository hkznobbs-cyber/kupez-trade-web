"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="section-navy relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.03)_0%,transparent_50%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="container relative mx-auto px-4 py-24 md:py-32 lg:py-40">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="mb-4 text-sm font-medium uppercase tracking-widest text-gold">
            {t("eyebrow")}
          </div>
          <div className="gold-accent-line mx-auto mb-8" />
          <h1 className="text-balance text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            {t("title")}
          </h1>
          <div className="mt-6 text-lg text-slate-300 md:text-xl">{t("subtitle")}</div>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/contact" className="btn-on-dark">
              {t("cta")}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link href="/compliance" className="btn-outline-gold">
              {t("ctaSecondary")}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
