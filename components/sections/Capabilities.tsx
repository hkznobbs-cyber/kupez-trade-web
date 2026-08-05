"use client";

import { useTranslations } from "next-intl";
import {
  Search,
  Truck,
  FileCheck,
  Building2,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const capabilityKeys = [
  { key: "consulting", icon: Search },
  { key: "logistics", icon: Truck },
  { key: "customs", icon: FileCheck },
  { key: "settlement", icon: Building2 },
] as const;

export function Capabilities() {
  const t = useTranslations("capabilities");

  return (
    <section className="section-light py-20 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {capabilityKeys.map(({ key, icon: Icon }) => (
            <div key={key} className="card-enterprise group">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md border border-gold/30 bg-surface-muted">
                <Icon className="h-5 w-5 text-navy-deep" strokeWidth={1.5} />
              </div>
              <h3 className="text-lg font-semibold text-navy-deep">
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
