import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui/PageHero";
import { Search, Truck, FileCheck, Building2, Check } from "lucide-react";

const serviceKeys = [
  { key: "consulting", icon: Search },
  { key: "logistics", icon: Truck },
  { key: "customs", icon: FileCheck },
  { key: "settlement", icon: Building2 },
] as const;

type Props = {
  params: { locale: string };
};

export default async function ServicesPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations("servicesPage");

  return (
    <>
      <PageHero title={t("title")} subtitle={t("subtitle")} />
      <section className="section-light py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-12">
            {serviceKeys.map(({ key, icon: Icon }, index) => (
              <article
                key={key}
                className="grid gap-8 border-b border-slate-200 pb-12 last:border-0 lg:grid-cols-[auto_1fr]"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md border border-gold/30 bg-surface-muted">
                    <Icon className="h-7 w-7 text-navy-deep" strokeWidth={1.5} />
                  </div>
                  <span className="hidden text-4xl font-bold text-slate-200 lg:block">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-navy-deep">
                    {t(`items.${key}.title`)}
                  </h2>
                  <div className="mt-3 text-slate-600 leading-relaxed">
                    {t(`items.${key}.description`)}
                  </div>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {(["0", "1", "2", "3"] as const).map((i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-muted" aria-hidden />
                        <span>{t(`items.${key}.features.${i}`)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
