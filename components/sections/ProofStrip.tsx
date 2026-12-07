import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/utils";

export async function ProofStrip() {
  const t = await getTranslations("intro");
  const stats = t.raw("stats") as { value: string; label: string }[];

  return (
    <section aria-label={t("label")} className="border-y border-gold bg-paper-deep">
      <ul className="frame grid md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => (
          <li
            key={`${stat.value}-${index}`}
            className={cn(
              "flex min-w-0 items-baseline gap-3 border-gold py-3 md:py-4",
              index > 0 && "border-t md:border-t-0",
              index % 2 === 1 && "md:border-l md:pl-6",
              index % 2 === 0 && "md:pr-6",
              index >= 2 && "md:border-t md:pt-4",
              index > 0 && "xl:border-l xl:border-t-0 xl:pl-6 xl:pt-4",
              index === 0 && "xl:pl-0 xl:pr-6"
            )}
          >
            <span className="label shrink-0 text-ink">{stat.value}</span>
            <span className="label text-ink-muted">{stat.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
