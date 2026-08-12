"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { AmbientMeshBackground } from "@/components/ui/AmbientMeshBackground";
import { FileText, Factory, FileSignature, Truck } from "lucide-react";

const stepIcons = [FileText, Factory, FileSignature, Truck];
const stepKeys = ["0", "1", "2", "3"] as const;

export function Workflow() {
  const t = useTranslations("workflow");

  return (
    <section className="section-navy relative border-b border-slate-800/70 py-20 md:py-28">
      <AmbientMeshBackground variant="subtle" />
      <div className="container relative mx-auto px-4">
        <div className="mb-12 grid items-end gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-12 lg:mb-16">
          <h2 className="text-balance text-4xl font-semibold leading-[1.02] text-slate-50 md:text-5xl">
            {t("title")}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-slate-400 md:text-lg">
            {t("subtitle")}
          </p>
        </div>

        <div className="relative grid border-l border-t border-slate-800/80 md:grid-cols-2 lg:grid-cols-4">
          <div className="workflow-connection-light" aria-hidden />
          {stepKeys.map((key, index) => {
            const Icon = stepIcons[index];
            const stepNum = String(index + 1).padStart(2, "0");
            return (
              <motion.article
                key={key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative min-h-[310px] overflow-hidden border-b border-r border-slate-800/80 bg-slate-900/45 p-6 backdrop-blur-md transition-all duration-300 ease-out hover:z-10 hover:border-accent-gold/45 hover:bg-slate-900/70 hover:shadow-lg hover:shadow-accent-gold/10 md:p-7"
              >
                <div className="mb-12 flex items-center justify-between gap-4">
                  <div className="workflow-number">
                    {stepNum}
                  </div>
                  <Icon className="h-5 w-5 text-slate-600 transition-all duration-300 ease-out group-hover:text-accent-gold" strokeWidth={1.5} />
                </div>
                <div className="mb-3 text-xs text-slate-500">
                  {t("stepLabel", { num: stepNum })}
                </div>
                <h3 className="text-xl font-semibold leading-snug text-slate-50">
                  {t(`steps.${key}.title`)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {t(`steps.${key}.description`)}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
