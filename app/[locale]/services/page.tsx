import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Arrow } from "@/components/layout/Header";
import { Chapter } from "@/components/ui/Chapter";

type Item = { key: string; title: string; text: string; points: string[] };

type Props = {
  params: { locale: string };
};

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "services" });
  return {
    title: `${t("label")} — Kupez Trade`,
    description: t("lead"),
  };
}

export default async function ServicesPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations("services");
  const items = t.raw("items") as Item[];

  return (
    <article className="bg-paper pb-28 pt-[calc(var(--header-h)+3.5rem)] md:pb-36">
      <div className="frame">
        <Chapter as="h1" index="01" label={t("label")} title={t("title")} lead={t("lead")} />
      </div>
      <div className="frame mt-16 md:mt-24">
        {items.map((item, index) => (
          <section key={item.key} id={item.key} className="border-t border-gold py-14 md:py-20">
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="label text-gold">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="display mt-4 text-[clamp(2rem,3.4vw,3.25rem)]">{item.title}</h2>
              </div>
              <div className="md:col-span-6 md:col-start-7">
                <p className="text-[17px] leading-relaxed text-ink-soft">{item.text}</p>
                <ul className="mt-8">
                  {item.points.map((point) => (
                    <li key={point} className="border-t border-ink/15 py-3 text-[15px] leading-relaxed text-ink-muted">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ))}
        <div className="border-t border-gold pt-12">
          <Link href="/contact" className="group inline-flex items-center gap-3 text-[15px] font-medium">
            <span className="link-underline">{t("cta")}</span>
            <Arrow className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
