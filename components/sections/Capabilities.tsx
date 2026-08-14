"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Building2, FileCheck2, Search, Truck } from "lucide-react";

const services = [
  { key: "consulting", icon: Search, className: "md:col-span-2 md:row-span-2", image: "/images/container-yard.jpg" },
  { key: "legal", icon: Building2, className: "md:col-span-2", metric: "20%" },
  { key: "customs", icon: FileCheck2, className: "md:col-span-1", metric: "EAC" },
  { key: "logistics", icon: Truck, className: "md:col-span-1", image: "/images/factory-logistics-v2.jpg" },
] as const;

export function Capabilities() {
  const t = useTranslations("coreServices");
  const reduceMotion = useReducedMotion();

  return (
    <section id="services" className="relative overflow-hidden border-b border-zinc-800/80 bg-zinc-950 py-24 lg:py-32">
      <div className="pointer-events-none absolute right-0 top-24 h-80 w-80 rounded-full bg-emerald-400/[0.05] blur-[110px]" aria-hidden />
      <div className="max-w-7xl relative mx-auto px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="mb-4 block font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">{t("eyebrow")}</span>
          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-zinc-50 lg:text-4xl">{t("title")}</h2>
          <p className="max-w-2xl text-base text-zinc-400">{t("subtitle")}</p>
        </div>

        <div className="mt-12 grid gap-3 md:grid-cols-4 md:grid-rows-2">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.key}
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className={`premium-card group min-h-[280px] p-6 md:p-7 ${service.className}`}
              >
                {"image" in service && service.image ? (
                  <>
                    <Image src={service.image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover saturate-[0.55] transition duration-700 group-hover:scale-[1.03]" />
                    <div className="image-shade absolute inset-0" aria-hidden />
                  </>
                ) : null}
                <div className="relative flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-800/80 bg-zinc-950/60 text-emerald-400 backdrop-blur-sm">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </span>
                    {"metric" in service && service.metric ? <span className="text-3xl font-semibold tracking-tight text-emerald-400">{service.metric}</span> : null}
                  </div>
                  <div className="mt-auto pt-16">
                    <h3 className="max-w-xl text-xl font-semibold leading-snug text-zinc-50 md:text-2xl">{t(`items.${service.key}.title`)}</h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300">{t(`items.${service.key}.description`)}</p>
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
