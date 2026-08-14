"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Factory, FileSignature, FileText, Truck } from "lucide-react";

const steps = [
  { key: "0", icon: FileText },
  { key: "1", icon: Factory },
  { key: "2", icon: FileSignature },
  { key: "3", icon: Truck },
] as const;

export function Workflow() {
  const t = useTranslations("workflow");
  const reduceMotion = useReducedMotion();

  return (
    <section className="border-b border-zinc-800/80 bg-zinc-950 py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="mb-4 block font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">01 - 04</span>
          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-zinc-50 lg:text-4xl">{t("title")}</h2>
          <p className="max-w-2xl text-base text-zinc-400">{t("subtitle")}</p>
        </div>

        <div className="mt-12 grid border-t border-zinc-800/80 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.article
                key={step.key}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="group min-h-[290px] border-b border-zinc-800/80 px-1 py-7 md:border-r md:px-6 lg:first:pl-0 lg:last:border-r-0"
              >
                <div className="flex items-center justify-between gap-5">
                  <span className="text-sm font-medium text-zinc-600">{String(index + 1).padStart(2, "0")}</span>
                  <Icon className="h-5 w-5 text-zinc-600 transition-colors duration-200 group-hover:text-emerald-400" strokeWidth={1.5} />
                </div>
                <h3 className="mt-16 text-xl font-semibold leading-snug text-zinc-100">{t(`steps.${step.key}.title`)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">{t(`steps.${step.key}.description`)}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
