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
    <section className="surface-light-band border-b border-slate-200 bg-white py-24 text-slate-900 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="mb-4 text-3xl font-semibold tracking-[-0.02em] text-slate-900 lg:text-4xl">{t("title")}</h2>
          <p className="max-w-2xl text-base text-slate-600">{t("subtitle")}</p>
        </div>

        <div className="mt-12 grid border-t border-slate-200 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.article
                key={step.key}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={reduceMotion ? { duration: 0.18 } : { type: "spring", stiffness: 240, damping: 28, mass: 0.8, delay: index * 0.04 }}
                className="group min-h-[290px] border-b border-slate-200 px-1 py-7 md:border-r md:px-6 lg:first:pl-0 lg:last:border-r-0"
              >
                <div className="flex items-center justify-between gap-5">
                  <span className="text-sm font-medium text-zinc-600">{String(index + 1).padStart(2, "0")}</span>
                  <Icon className="h-5 w-5 text-slate-500 transition-colors duration-200 group-hover:text-sky-600" strokeWidth={1.5} />
                </div>
                <h3 className="mt-16 text-xl font-semibold leading-snug text-slate-900">{t(`steps.${step.key}.title`)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{t(`steps.${step.key}.description`)}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
