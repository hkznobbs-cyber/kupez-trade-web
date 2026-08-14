import { getTranslations } from "next-intl/server";
import { Building2, MapPin, ShieldCheck, Receipt, Check } from "lucide-react";

export async function ComplianceContent() {
  const t = await getTranslations("compliancePage");

  const entitySections = [
    { key: "chinaHQ" as const, icon: MapPin, type: "points" as const },
    { key: "russiaOOO" as const, icon: Building2, type: "points" as const },
  ];

  const processSections = [
    { key: "eac" as const, icon: ShieldCheck, type: "steps" as const },
    { key: "nds" as const, icon: Receipt, type: "points" as const },
  ];

  return (
    <section className="section-light py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="space-y-16">
          {[...entitySections, ...processSections].map(
            ({ key, icon: Icon, type }, index) => (
              <article
                key={key}
                className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr] lg:items-start"
              >
                <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 backdrop-blur-md transition-all duration-200 hover:border-zinc-700/80 hover:bg-zinc-900/60">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950">
                    <Icon className="h-6 w-6 text-emerald-400" strokeWidth={1.5} />
                  </div>
                  <div className="mt-4 text-xs font-semibold uppercase tracking-widest text-zinc-500">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h2 className="mt-2 text-xl font-bold text-zinc-50">
                    {t(`${key}.title`)}
                  </h2>
                </div>

                <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 backdrop-blur-md transition-all duration-200 hover:border-zinc-700/80 hover:bg-zinc-900/60 md:p-8">
                  <div className="leading-relaxed text-zinc-400">
                    {t(`${key}.description`)}
                  </div>

                  {type === "steps" ? (
                    <ol className="mt-8 space-y-4">
                      {(["0", "1", "2", "3"] as const).map((i, stepIndex) => (
                        <li key={i} className="flex gap-4">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-emerald-400/40 bg-zinc-900 text-sm font-bold text-zinc-50">
                            {stepIndex + 1}
                          </span>
                          <div className="pt-1 text-sm text-zinc-400">
                            {t(`${key}.steps.${i}`)}
                          </div>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {(["0", "1", "2", "3"] as const).map((i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 rounded-xl border border-zinc-800/80 bg-zinc-950/50 p-3 text-sm text-zinc-400 transition-all duration-200 hover:border-zinc-700/80 hover:bg-zinc-900/60"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/70" aria-hidden />
                          <span>{t(`${key}.points.${i}`)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            )
          )}
        </div>

        <div className="mt-16 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-8 text-center backdrop-blur-md md:p-12">
          <div className="text-sm font-medium uppercase tracking-widest text-emerald-400">
            {t("flow.eyebrow")}
          </div>
          <div className="mt-4 text-lg text-zinc-200 md:text-xl">
            {t("subtitle")}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-sm text-zinc-400">
            <span className="rounded-full border border-zinc-800 px-3 py-1">{t("flow.steps.china")}</span>
            <span className="text-emerald-400" aria-hidden>{t("flow.separator")}</span>
            <span className="rounded-full border border-zinc-800 px-3 py-1">{t("flow.steps.eac")}</span>
            <span className="text-emerald-400" aria-hidden>{t("flow.separator")}</span>
            <span className="rounded-full border border-zinc-800 px-3 py-1">{t("flow.steps.customs")}</span>
            <span className="text-emerald-400" aria-hidden>{t("flow.separator")}</span>
            <span className="rounded-full border border-zinc-800 px-3 py-1">{t("flow.steps.b2b")}</span>
            <span className="text-emerald-400" aria-hidden>{t("flow.separator")}</span>
            <span className="rounded-full border border-emerald-400/30 px-3 py-1 text-emerald-400">
              {t("flow.steps.nds")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
