"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Car, Cog, Wind, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const categoryKeys = [
  { key: "automobiles", icon: Car },
  { key: "autoParts", icon: Cog },
  { key: "hvac", icon: Wind },
] as const;

export function CategoryShowcase() {
  const t = useTranslations("categoriesHome");

  return (
    <section className="section-muted py-20 md:py-24">
      <div className="container mx-auto px-4">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        <div className="grid gap-6 md:grid-cols-3">
          {categoryKeys.map(({ key, icon: Icon }) => (
            <div key={key} className="card-enterprise">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md border border-gold/30 bg-surface-muted">
                <Icon className="h-6 w-6 text-navy-deep" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-navy-deep">
                {t(`items.${key}.title`)}
              </h3>
              <div className="mt-2 text-sm leading-relaxed text-slate-600">
                {t(`items.${key}.description`)}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/categories" className="btn-primary">
            {t("viewAll")}
            <ArrowRight className="ml-2 inline h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
