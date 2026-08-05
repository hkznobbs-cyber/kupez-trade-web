"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Car, Cog, Wind, FileDown, ArrowRight, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const categoryKeys = [
  { key: "automobiles", icon: Car },
  { key: "autoParts", icon: Cog },
  { key: "hvac", icon: Wind },
] as const;

type FilterKey = "all" | (typeof categoryKeys)[number]["key"];

export function CategoriesContent() {
  const t = useTranslations("categoriesPage");
  const [filter, setFilter] = useState<FilterKey>("all");

  const visible =
    filter === "all"
      ? categoryKeys
      : categoryKeys.filter((c) => c.key === filter);

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={cn(
            "rounded-md border px-4 py-2 text-sm font-medium transition",
            filter === "all"
              ? "border-navy-deep bg-navy-deep text-white"
              : "border-slate-300 bg-white text-slate-600 hover:border-gold/50"
          )}
        >
          {t("filterAll")}
        </button>
        {categoryKeys.map(({ key, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={cn(
              "flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition",
              filter === key
                ? "border-navy-deep bg-navy-deep text-white"
                : "border-slate-300 bg-white text-slate-600 hover:border-gold/50"
            )}
          >
            <Icon className="h-4 w-4" />
            {t(`items.${key}.title`)}
          </button>
        ))}
      </div>

      <div className="grid gap-8">
        {visible.map(({ key, icon: Icon }) => (
          <article key={key} className="card-enterprise overflow-hidden">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-gold/30 bg-surface-muted">
                <Icon className="h-7 w-7 text-navy-deep" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-navy-deep">
                  {t(`items.${key}.title`)}
                </h2>
                <div className="mt-2 text-slate-600">
                  {t(`items.${key}.description`)}
                </div>

                <div className="mt-4 inline-flex items-center gap-2 rounded-md border border-gold/30 bg-surface-muted px-3 py-1.5 text-sm">
                  <ShieldCheck className="h-4 w-4 text-gold-muted" />
                  <span className="font-medium text-navy-deep">
                    {t("certification")}:
                  </span>
                  <span className="text-slate-600">
                    {t(`items.${key}.certStatus`)}
                  </span>
                </div>

                <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-slate-500">
                  {t("specs")}
                </h3>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {(["0", "1", "2", "3"] as const).map((i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm text-slate-600"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      {t(`items.${key}.specs.${i}`)}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/contact" className="btn-primary">
                    {t("inquire")}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() =>
                      window.open(
                        `mailto:hkznobbs@gmail.com?subject=${encodeURIComponent(
                          `[Spec Request] ${t(`items.${key}.title`)}`
                        )}`,
                        "_blank"
                      )
                    }
                  >
                    <FileDown className="mr-2 h-4 w-4" />
                    {t("downloadSpec")}
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
