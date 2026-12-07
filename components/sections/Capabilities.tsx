import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Chapter } from "@/components/ui/Chapter";

type Item = { key: string; title: string; text: string };

export async function Capabilities() {
  const t = await getTranslations("services");
  const items = t.raw("items") as Item[];

  return (
    <section id="services" className="bg-paper py-28 md:py-36">
      <div className="frame">
        <Chapter index="01" label={t("label")} title={t("title")} lead={t("lead")} />
        <ol className="mt-16 md:mt-24">
          {items.map((item, index) => (
            <li key={item.key} className="border-t border-gold">
              <Link
                href={`/services#${item.key}`}
                className="group grid gap-4 py-8 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10"
              >
                <span className="label text-gold md:col-span-1">{String(index + 1).padStart(2, "0")}</span>
                <span className="display text-[clamp(1.75rem,3vw,2.6rem)] md:col-span-5">
                  <span className="link-underline">{item.title}</span>
                </span>
                <span className="text-[15px] leading-relaxed text-ink-muted md:col-span-6">{item.text}</span>
              </Link>
            </li>
          ))}
          <li aria-hidden className="border-t border-gold" />
        </ol>
      </div>
    </section>
  );
}
