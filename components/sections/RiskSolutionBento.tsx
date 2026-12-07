import { getTranslations } from "next-intl/server";
import { Chapter } from "@/components/ui/Chapter";

type Risk = { risk: string; problem: string; solution: string; text: string };

export async function RiskSolutionBento() {
  const t = await getTranslations("risks");
  const items = t.raw("items") as Risk[];

  return (
    <section id="risks" className="bg-paper-deep py-28 md:py-36">
      <div className="frame">
        <Chapter index="02" label={t("label")} title={t("title")} />
        <div className="mt-16 md:mt-24">
          {items.map((item, index) => {
            const mark = String(index + 1).padStart(2, "0");
            return (
              <article key={item.risk} className="grid border-t border-gold md:grid-cols-2">
                <div className="py-8 md:py-12 md:pr-12">
                  <p className="label text-ink-muted">
                    <span className="text-gold">{mark}</span>
                    <span className="mx-3 text-gold" aria-hidden>
                      /
                    </span>
                    {t("riskLabel")}
                  </p>
                  <h3 className="display mt-4 text-[clamp(1.8rem,3vw,2.75rem)]">{item.risk}</h3>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-muted">{item.problem}</p>
                </div>
                <div className="border-t border-gold py-8 md:border-l md:border-t-0 md:py-12 md:pl-12">
                  <p className="label text-ink-muted">
                    <span className="text-gold">{mark}</span>
                    <span className="mx-3 text-gold" aria-hidden>
                      /
                    </span>
                    {t("solutionLabel")}
                  </p>
                  <h3 className="display mt-4 text-[clamp(1.8rem,3vw,2.75rem)]">{item.solution}</h3>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft">{item.text}</p>
                </div>
              </article>
            );
          })}
          <div aria-hidden className="border-t border-gold" />
        </div>
      </div>
    </section>
  );
}
