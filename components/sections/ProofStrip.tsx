"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

const proofItems = [
  { value: "20%", label: "nds" },
  { value: "EAC / OTTS", label: "customs" },
  { value: "CN -> RU", label: "audit" },
] as const;

export function ProofStrip() {
  const t = useTranslations("hero");
  const reduceMotion = useReducedMotion();

  return (
    <section className="surface-light-band border-b border-slate-200 bg-white" aria-label="Operating principles">
      <div className="max-w-7xl mx-auto grid px-6 lg:px-8 sm:grid-cols-3">
        {proofItems.map((item, index) => (
          <motion.div
            key={item.value}
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.07, ease: [0.16, 1, 0.3, 1] }}
            className="flex min-h-[108px] items-center gap-4 border-b border-zinc-800/80 py-5 last:border-b-0 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0"
          >
            <span className="text-2xl font-semibold tracking-tight text-sky-600 sm:text-3xl">{item.value}</span>
            <span className="max-w-32 text-sm leading-snug text-slate-600">{t(`signals.${item.label}`)}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
