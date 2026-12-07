import { getTranslations } from "next-intl/server";
import { Chapter } from "@/components/ui/Chapter";

export async function Workflow() {
  const t = await getTranslations("process");
  const steps = t.raw("steps") as { title: string; text: string }[];

  return (
    <section id="process" className="bg-paper py-28 md:py-36">
      <div className="frame">
        <Chapter index="03" label={t("label")} title={t("title")} />
        <ol className="relative mt-16 md:mt-24 md:grid md:grid-cols-4 md:gap-10">
          <span aria-hidden className="pointer-events-none absolute left-0 top-[0.45rem] hidden h-px w-3/4 bg-gold md:block" />
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative border-l border-gold pb-12 pl-6 last:border-transparent md:border-0 md:pb-0 md:pl-0"
            >
              <span className="label absolute -left-3 top-0 bg-paper pr-2 text-gold md:static md:inline-block md:pr-3">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="display mt-4 text-[clamp(1.5rem,2.2vw,2.05rem)] md:mt-8">{step.title}</h3>
              <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-ink-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
