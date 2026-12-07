import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BasePair } from "@/components/sections/Bases";
import { Chapter } from "@/components/ui/Chapter";

type Props = {
  params: { locale: string };
};

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "compliance" });
  return {
    title: `${t("title")} — Kupez Trade`,
    description: t("lead"),
  };
}

export default async function CompliancePage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations("compliance");
  const bases = await getTranslations("bases");
  const eac = t.raw("eac.steps") as string[];
  const nds = t.raw("nds.points") as string[];
  const flow = t.raw("flow.steps") as string[];

  return (
    <article>
      <section className="bg-paper pb-8 pt-[calc(var(--header-h)+3.5rem)]">
        <div className="frame">
          <Chapter as="h1" index="04" label={t("title")} title={bases("title")} lead={bases("lead")} />
        </div>
      </section>

      <section className="bg-paper pb-20 pt-8 md:pb-28">
        <div className="frame">
          <BasePair />
        </div>
      </section>

      <section className="bg-paper-deep py-20 md:py-28">
        <div className="frame">
          <p className="label text-gold">01</p>
          <h2 className="display mt-4 max-w-[16ch] text-[clamp(2rem,4vw,3.5rem)]">{t("eac.title")}</h2>
          <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-ink/75">{t("eac.description")}</p>
          <ol className="relative mt-14 md:grid md:grid-cols-4 md:gap-8">
            <span aria-hidden className="pointer-events-none absolute left-0 top-[0.45rem] hidden h-px w-3/4 bg-gold md:block" />
            {eac.map((step, index) => (
              <li
                key={step}
                className="relative border-l border-gold pb-10 pl-6 last:border-transparent md:border-0 md:pb-0 md:pl-0"
              >
                <span className="label absolute -left-3 top-0 bg-paper-deep pr-2 text-gold md:static md:inline-block md:bg-paper-deep md:pr-3">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft md:mt-8">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="frame grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="label text-gold">02</p>
            <h2 className="display mt-4 text-[clamp(2rem,4vw,3.5rem)]">{t("nds.title")}</h2>
            <p className="mt-5 max-w-md text-[17px] leading-relaxed text-ink/75">{t("nds.description")}</p>
          </div>
          <ul className="md:col-span-6 md:col-start-7">
            {nds.map((point, index) => (
              <li key={point} className="grid grid-cols-[auto_1fr] gap-4 border-t border-gold py-4">
                <span className="label text-gold">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-[15px] leading-relaxed text-ink-soft">{point}</span>
              </li>
            ))}
            <li aria-hidden className="border-t border-gold" />
          </ul>
        </div>
      </section>

      <section className="bg-ink py-14 text-paper md:py-16">
        <div className="frame">
          <p className="label text-gold-light">{t("flow.label")}</p>
          <ol className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-0 sm:gap-y-3">
            {flow.map((step, index) => (
              <li key={step} className="flex items-center gap-3">
                {index > 0 ? (
                  <span aria-hidden className="hidden h-px w-8 bg-gold sm:inline-block" />
                ) : null}
                <span className="label text-paper/80">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </article>
  );
}
