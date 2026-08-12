import { getTranslations } from "next-intl/server";
import { Users, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { CONTACT } from "@/lib/constants";
import { CopyEmailButtonClient } from "@/components/ui/CopyEmailButtonClient";

const emailChannels = [
  { key: "commercial" as const, email: CONTACT.emails.commercial.email },
  { key: "suppliers" as const, email: CONTACT.emails.suppliers.email },
  { key: "press" as const, email: CONTACT.emails.press.email },
];

export async function ContactPageContent() {
  const t = await getTranslations("contactPage");

  const offices = [
    { key: "china" as const, label: t("offices.china.label"), address: t("offices.china.address") },
    { key: "russia" as const, label: t("offices.russia.label"), address: t("offices.russia.address") },
  ];

  return (
    <>
      <section className="section-light relative py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {emailChannels.map(({ key, email }) => (
              <div key={key} className="card-enterprise group">
                <div className="icon-badge-dark mb-3 h-10 w-10 group-hover:border-accent-gold/40">
                  <Mail className="h-5 w-5 text-ocean-surface" strokeWidth={1.5} />
                </div>
                <div className="text-sm font-semibold text-studio-ink">{t(`channels.${key}.title`)}</div>
                <div className="mt-1 text-xs text-slate-500">{t(`channels.${key}.description`)}</div>
                <div className="mt-3">
                  <CopyEmailButtonClient
                    email={email}
                    label={email}
                    copiedLabel={t("copied")}
                  />
                </div>
              </div>
            ))}
            <a
              href={CONTACT.telegram.community.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card-enterprise group flex flex-col"
            >
              <div className="icon-badge-dark mb-3 h-10 w-10 group-hover:border-accent-gold/40">
                <Users className="h-5 w-5 text-ocean-surface" />
              </div>
              <div className="text-sm font-semibold text-studio-ink">{t("community.title")}</div>
              <div className="mt-2 text-xs text-slate-500">{t("community.action")}</div>
            </a>
          </div>

          <div className="mt-12 rounded-xl border border-slate-200 bg-surface-muted p-6 md:p-8">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-studio-ink">
              <MapPin className="h-5 w-5 shrink-0 text-slate-500" aria-hidden />
              {t("offices.title")}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {offices.map(({ key, label, address }) => (
                <div key={key} className="rounded-lg border border-slate-200 bg-white p-5 transition-all duration-300 ease-out hover:border-accent-gold/30">
                  <div className="text-sm font-semibold text-studio-ink">{label}</div>
                  <div className="mt-2 text-sm text-slate-600">{address}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-muted relative py-16 md:py-20" id="contact-managers">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl">
            <div className="mb-8 text-center">
              <div className="gold-accent-line mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-slate-50 md:text-3xl">{t("formTitle")}</h2>
              <div className="mt-3 text-slate-400">{t("formSubtitle")}</div>
            </div>
            <div className="form-panel-dark">
              <ContactForm id="contact-page-form" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
