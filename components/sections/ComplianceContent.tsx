import { getTranslations } from "next-intl/server";
import { Building2, ShieldCheck, Receipt, Check } from "lucide-react";

export async function ComplianceContent() {
  const t = await getTranslations("compliancePage");

  const sections = [
    {
      key: "ooo" as const,
      icon: Building2,
      type: "points" as const,
    },
    {
      key: "eac" as const,
      icon: ShieldCheck,
      type: "steps" as const,
    },
    {
      key: "nds" as const,
      icon: Receipt,
      type: "points" as const,
    },
  ];

  return (
    <section className="section-light py-16 md:py-20">
      <div className="container mx-auto px-4">
        <div className="space-y-16">
          {sections.map(({ key, icon: Icon, type }, index) => (
            <article
              key={key}
              className="grid gap-8 lg:grid-cols-[280px_1fr] lg:items-start"
            >
              <div className="rounded-lg border border-slate-200 bg-surface-muted p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-md border border-gold/30 bg-white">
                  <Icon className="h-6 w-6 text-navy-deep" strokeWidth={1.5} />
                </div>
                <div className="mt-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h2 className="mt-2 text-xl font-bold text-navy-deep">
                  {t(`${key}.title`)}
                </h2>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-6 md:p-8">
                <div className="text-slate-600 leading-relaxed">
                  {t(`${key}.description`)}
                </div>

                {type === "steps" ? (
                  <ol className="mt-8 space-y-4">
                    {(["0", "1", "2", "3"] as const).map((i, stepIndex) => (
                      <li key={i} className="flex gap-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-surface-muted text-sm font-bold text-navy-deep">
                          {stepIndex + 1}
                        </span>
                        <div className="pt-1 text-sm text-slate-700">
                          {t(`${key}.steps.${i}`)}
                        </div>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {(["0", "1", "2", "3"] as const).map((i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 rounded-md border border-slate-100 bg-surface-muted/50 p-3 text-sm text-slate-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-muted" aria-hidden />
                        <span>{t(`${key}.points.${i}`)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-lg border border-gold/20 bg-navy-deep p-8 text-center md:p-12">
          <div className="text-sm font-medium uppercase tracking-widest text-gold">
            {t("flow.eyebrow")}
          </div>
          <div className="mt-4 text-lg text-slate-200 md:text-xl">
            {t("subtitle")}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-sm text-slate-400">
            <span className="rounded border border-white/10 px-3 py-1">{t("flow.steps.china")}</span>
            <span className="text-gold">→</span>
            <span className="rounded border border-white/10 px-3 py-1">{t("flow.steps.eac")}</span>
            <span className="text-gold">→</span>
            <span className="rounded border border-white/10 px-3 py-1">{t("flow.steps.customs")}</span>
            <span className="text-gold">→</span>
            <span className="rounded border border-white/10 px-3 py-1">{t("flow.steps.b2b")}</span>
            <span className="text-gold">→</span>
            <span className="rounded border border-gold/30 px-3 py-1 text-gold">{t("flow.steps.nds")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
