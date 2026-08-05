"use client";

import { useTranslations } from "next-intl";
import { X, Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const itemIndices = ["0", "1", "2", "3"] as const;

export function WhyChooseUs() {
  const t = useTranslations("whyChooseUs");

  return (
    <section className="section-navy py-20 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading
          title={t("title")}
          subtitle={t("subtitle")}
          dark
        />
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-lg border border-white/10 bg-white/5 p-6 md:p-8">
            <h3 className="text-lg font-semibold text-slate-400">
              {t("traditional.title")}
            </h3>
            <ul className="mt-6 space-y-4">
              {itemIndices.map((i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-400">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-red-400/70" />
                  {t(`traditional.items.${i}`)}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-gold/30 bg-white/5 p-6 md:p-8">
            <h3 className="text-lg font-semibold text-gold">
              {t("kupez.title")}
            </h3>
            <ul className="mt-6 space-y-4">
              {itemIndices.map((i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {t(`kupez.items.${i}`)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
