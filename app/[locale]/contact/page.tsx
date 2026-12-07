import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Chapter } from "@/components/ui/Chapter";
import { Clock } from "@/components/ui/Clock";
import { CopyButton } from "@/components/ui/CopyButton";
import { ContactForm } from "@/components/sections/ContactForm";
import { Arrow } from "@/components/layout/Header";
import { BASES, CONTACT } from "@/lib/constants";

type Props = {
  params: { locale: string };
};

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "contact" });
  return {
    title: `${t("label")} — Kupez Trade`,
    description: t("lead"),
  };
}

export default async function ContactPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const bases = await getTranslations("bases");

  return (
    <article>
      <section className="bg-paper pb-16 pt-[calc(var(--header-h)+3.5rem)] md:pb-20">
        <div className="frame">
          <Chapter as="h1" index="05" label={t("label")} title={t("title")} lead={t("lead")} />
          <p className="label mt-8 text-ink-muted">{t("hours")}</p>
          <div className="mt-12 grid border-t border-gold md:grid-cols-3">
            <div className="py-8 md:pr-8">
              <p className="label text-ink-muted">{t("channels.commercial.sub")}</p>
              <h2 className="display mt-3 text-[clamp(1.6rem,2.4vw,2.15rem)]">{t("channels.commercial.title")}</h2>
              <a href={`mailto:${CONTACT.emails.commercial}`} className="link-underline mt-5 inline-block text-[15px]">
                {CONTACT.emails.commercial}
              </a>
              <div className="mt-4">
                <CopyButton value={CONTACT.emails.commercial} label={t("copy")} copiedLabel={t("copied")} />
              </div>
            </div>
            <div className="border-t border-gold py-8 md:border-l md:border-t-0 md:px-8">
              <p className="label text-ink-muted">{t("channels.suppliers.sub")}</p>
              <h2 className="display mt-3 text-[clamp(1.6rem,2.4vw,2.15rem)]">{t("channels.suppliers.title")}</h2>
              <a href={`mailto:${CONTACT.emails.suppliers}`} className="link-underline mt-5 inline-block text-[15px]">
                {CONTACT.emails.suppliers}
              </a>
              <div className="mt-4">
                <CopyButton value={CONTACT.emails.suppliers} label={t("copy")} copiedLabel={t("copied")} />
              </div>
            </div>
            <div className="border-t border-gold py-8 md:border-l md:border-t-0 md:pl-8">
              <p className="label text-ink-muted">{t("channels.community.sub")}</p>
              <h2 className="display mt-3 text-[clamp(1.6rem,2.4vw,2.15rem)]">{t("channels.community.title")}</h2>
              <a
                href={CONTACT.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-gold"
              >
                <span className="link-underline">{t("telegram")}</span>
                <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper-deep py-20 md:py-28">
        <div className="frame">
          <p className="label text-ink-muted">{t("offices.title")}</p>
          <div className="mt-8 grid border-t border-gold md:grid-cols-2">
            <div className="py-8 md:pr-12">
              <h2 className="display text-[clamp(2rem,3vw,2.75rem)]">{bases("china.city")}</h2>
              <p className="label mt-3 text-gold">{t("offices.china.label")}</p>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-ink-muted">{t("offices.china.address")}</p>
              <p className="label mt-5 text-ink-muted">
                {bases("localTime")} <Clock timeZone={BASES.china.timeZone} className="ml-2 text-ink" />
              </p>
            </div>
            <div className="border-t border-gold py-8 md:border-l md:border-t-0 md:pl-12">
              <h2 className="display text-[clamp(2rem,3vw,2.75rem)]">{bases("russia.city")}</h2>
              <p className="label mt-3 text-gold">{t("offices.russia.label")}</p>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-ink-muted">{t("offices.russia.address")}</p>
              <p className="label mt-5 text-ink-muted">
                {bases("localTime")} <Clock timeZone={BASES.russia.timeZone} className="ml-2 text-ink" />
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper-sheet py-20 md:py-28">
        <div className="frame grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="label text-gold">(06)</p>
            <h2 className="display mt-4 text-[clamp(2rem,3.4vw,3.25rem)]">{t("form.title")}</h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-ink-muted">{t("lead")}</p>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </article>
  );
}
