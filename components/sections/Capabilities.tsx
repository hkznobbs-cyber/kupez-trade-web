"use client";

import { useTranslations } from "next-intl";
import { Search, Building2, FileCheck, Truck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AmbientMeshBackground } from "@/components/ui/AmbientMeshBackground";

const serviceKeys = [
  { key: "consulting", icon: Search },
  { key: "legal", icon: Building2 },
  { key: "customs", icon: FileCheck },
  { key: "logistics", icon: Truck },
] as const;

export function Capabilities() {
  const t = useTranslations("coreServices");

  return (
    <section className="section-light relative py-20 md:py-28">
      <AmbientMeshBackground variant="light" />
      <div className="container relative mx-auto px-4">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {serviceKeys.map(({ key, icon: Icon }) => (
            <div key={key} className="service-card group">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-ocean-surface/10 bg-ocean-surface/5 transition-colors duration-300 ease-out group-hover:border-accent-gold/30">
                <Icon className="h-5 w-5 text-ocean-surface" strokeWidth={1.5} />
              </div>
              <h3 className="text-base font-semibold text-studio-ink">
                {t(`items.${key}.title`)}
              </h3>
              <div className="mt-2 text-sm leading-relaxed text-slate-600">
                {t(`items.${key}.description`)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
