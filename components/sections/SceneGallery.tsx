"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";

const scenes = [
  { image: "/images/factory-logistics-v2.jpg", key: "factory", size: "md:col-span-7" },
  { image: "/images/container-yard.jpg", key: "yard", size: "md:col-span-5" },
] as const;

export function SceneGallery() {
  const t = useTranslations("sceneGallery");
  const reduceMotion = useReducedMotion();

  return (
    <section className="surface-muted-band border-b border-slate-200 bg-slate-100 py-20 text-slate-900 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-[-0.02em] text-slate-900 lg:text-4xl">{t("title")}</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-600">{t("subtitle")}</p>
        </div>
        <div className="mt-10 grid gap-3 md:grid-cols-12">
          {scenes.map((scene, index) => (
            <motion.figure key={scene.key} initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: reduceMotion ? 0 : index * 0.08 }} className={`group relative min-h-[280px] overflow-hidden rounded-xl border border-slate-200 ${scene.size}`}>
              <Image src={scene.image} alt={t(`items.${scene.key}.alt`)} fill sizes="(max-width: 768px) 100vw, 60vw" className="object-cover saturate-[0.68] contrast-[1.04] transition duration-700 group-hover:scale-[1.035] group-hover:saturate-[0.82]" />
              <div className="image-shade absolute inset-0" aria-hidden />
            <figcaption className="absolute inset-x-0 bottom-0 border-t border-white/15 bg-[var(--color-brand-primary)]/90 px-5 py-4">
                <p className="text-sm font-medium text-white">{t(`items.${scene.key}.title`)}</p>
                <p className="mt-1 text-xs text-slate-300">{t(`items.${scene.key}.caption`)}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
