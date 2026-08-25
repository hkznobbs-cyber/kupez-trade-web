"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Building2, ChevronDown, FileCheck2, Search, Truck } from "lucide-react";
import { useState } from "react";

const services = [
  { key: "consulting", icon: Search, image: "/images/container-yard.jpg", visual: "photo" },
  { key: "legal", icon: Building2, metric: "20%", visual: "dashboard" },
  { key: "customs", icon: FileCheck2, metric: "EAC", visual: "contract" },
  { key: "logistics", icon: Truck, image: "/images/factory-logistics-v2.jpg", visual: "photo" },
] as const;

export function Capabilities() {
  const t = useTranslations("coreServices");
  const reduceMotion = useReducedMotion();
  const [expandedKey, setExpandedKey] = useState<string | null>(null);

  return (
    <section id="services" className="surface-light-band relative overflow-hidden border-b border-slate-200 bg-slate-50 py-24 text-slate-900 lg:py-32">
      <div className="max-w-7xl relative mx-auto px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="mb-4 text-3xl font-semibold tracking-[-0.02em] text-slate-900 lg:text-4xl">{t("title")}</h2>
          <p className="max-w-2xl text-base text-slate-600">{t("subtitle")}</p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            const expanded = expandedKey === service.key;
            return (
              <motion.article
                key={service.key}
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={reduceMotion ? { duration: 0.18 } : { type: "spring", stiffness: 240, damping: 28, mass: 0.8, delay: index * 0.04 }}
                className={`premium-card group min-h-[390px] p-0 ${expanded ? "ring-2 ring-sky-500/30" : ""}`}
              >
                {"image" in service && service.image ? (
                  <>
                    <div className="relative h-40 overflow-hidden">
                      <Image src={service.image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover saturate-[0.6] transition duration-700 group-hover:scale-[1.03]" />
                      <div className="image-shade absolute inset-0" aria-hidden />
                    </div>
                  </>
                ) : null}
                {service.visual === "dashboard" ? <div className="mockup-dashboard" aria-hidden><div className="h-2 w-16 rounded-full bg-sky-200" /><div className="mt-4 grid grid-cols-3 gap-2"><span /><span /><span /></div><div className="mt-4 h-12 rounded border border-sky-100 bg-white"><i /><i /><i /><i /></div></div> : null}
                {service.visual === "contract" ? <div className="mockup-contract" aria-hidden><div className="h-2 w-20 bg-slate-300" /><div className="mt-3 h-1.5 w-full bg-slate-200" /><div className="mt-2 h-1.5 w-4/5 bg-slate-200" /><div className="mt-6 flex justify-between"><span /><span /></div></div> : null}
                <div className="relative flex flex-1 flex-col p-5 md:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-sky-600">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    {"metric" in service && service.metric ? <span className="text-3xl font-semibold tracking-tight text-sky-600">{service.metric}</span> : null}
                  </div>
                  <div className="mt-5">
                    <h3 className="text-lg font-semibold leading-snug text-slate-900">{t(`items.${service.key}.title`)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{t(`items.${service.key}.description`)}</p>
                    <AnimatePresence initial={false}>
                      {expanded ? (
                        <motion.p
                          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0, y: -6 }}
                          animate={{ opacity: 1, height: "auto", y: 0 }}
                          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, height: 0, y: -6 }}
                          transition={reduceMotion ? { duration: 0.16 } : { type: "spring", stiffness: 300, damping: 30 }}
                          className="mt-3 overflow-hidden border-t border-slate-200 pt-3 text-sm leading-relaxed text-slate-600"
                        >{t(`details.${service.key}`)}</motion.p>
                      ) : null}
                    </AnimatePresence>
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                    <a href="#contact-managers" className="text-xs font-semibold text-sky-700 hover:text-sky-900">{t("request")}</a>
                    <button type="button" onClick={() => setExpandedKey(expanded ? null : service.key)} aria-expanded={expanded} className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 transition-colors hover:text-slate-900">
                      {expanded ? t("collapse") : t("expand")}<ChevronDown className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
                    </button>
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
