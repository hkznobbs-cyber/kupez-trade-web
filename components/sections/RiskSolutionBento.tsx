"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { BadgeCheck, FileCheck2, Landmark, ScanSearch } from "lucide-react";
import { cn } from "@/lib/utils";

const risks = [
  { key: "factories", icon: BadgeCheck, className: "lg:col-span-7", value: "SAIC" },
  { key: "quality", icon: ScanSearch, className: "lg:col-span-5", value: "QC" },
  { key: "payments", icon: Landmark, className: "lg:col-span-5", value: "20%" },
  { key: "customs", icon: FileCheck2, className: "lg:col-span-7", value: "EAC / OTTS" },
] as const;

type RiskSolutionBentoProps = {
  compact?: boolean;
  className?: string;
};

export function RiskSolutionBento({ compact = false, className }: RiskSolutionBentoProps) {
  const t = useTranslations("riskSolution");
  const reduceMotion = useReducedMotion();

  return (
    <section id="risk-solutions" className={cn("surface-muted-band relative overflow-hidden border-b border-slate-200 bg-slate-100 text-slate-900", className)}>
      <div className={cn("max-w-7xl relative mx-auto px-6 lg:px-8", compact ? "py-24 lg:py-32" : "py-24 lg:py-32")}>
        <div className="max-w-3xl">
          <h2 className="mb-4 text-3xl font-semibold tracking-[-0.02em] text-slate-900 lg:text-4xl">{t("title")}</h2>
          <p className="max-w-2xl text-base text-slate-600">{t("subtitle")}</p>
        </div>

        <div className="mt-12 grid gap-3 lg:grid-cols-12">
          {risks.map((risk, index) => {
            const Icon = risk.icon;
            return (
              <motion.article
                key={risk.key}
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={reduceMotion ? { duration: 0.18 } : { type: "spring", stiffness: 240, damping: 28, mass: 0.8, delay: index * 0.04 }}
                className={cn("premium-card min-h-[330px] p-6 sm:p-8", risk.className)}
              >
                <div className="flex h-full flex-col">
                  <div className="flex items-start justify-between gap-5">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sky-600">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    <span className="text-2xl font-semibold tracking-tight text-sky-600 md:text-3xl">{risk.value}</span>
                  </div>

                  <div className="mt-12 grid gap-7 sm:grid-cols-2 sm:gap-10">
                    <div>
                      <p className="text-xs font-medium text-slate-500">{t("riskLabel")}</p>
                      <h3 className="mt-2 text-xl font-semibold text-slate-900 md:text-2xl">{t(`items.${risk.key}.title`)}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">{t(`items.${risk.key}.problem`)}</p>
                    </div>
                    <div className="border-l border-slate-200 pl-5 sm:pl-7">
                      <p className="text-xs font-medium text-sky-700">{t("solutionLabel")}</p>
                      <h4 className="mt-2 text-base font-semibold text-slate-900">{t(`items.${risk.key}.solutionTitle`)}</h4>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">{t(`items.${risk.key}.solution`)}</p>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
