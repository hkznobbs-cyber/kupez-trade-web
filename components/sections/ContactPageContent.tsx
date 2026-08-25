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
      <section className="surface-light-band relative bg-[var(--color-bg-base)] py-20 text-slate-900 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {emailChannels.map(({ key, email }) => (
              <div key={key} className="card-enterprise group">
                <div className="icon-badge-dark mb-3 h-10 w-10 group-hover:border-sky-300">
                  <Mail className="h-5 w-5 text-sky-700" strokeWidth={1.5} />
                </div>
                <div className="text-sm font-semibold text-slate-900">{t(`channels.${key}.title`)}</div>
                <div className="mt-1 text-xs text-slate-600">{t(`channels.${key}.description`)}</div>
                <div className="mt-3">
                  <CopyEmailButtonClient
                    email={email}
                    label={email}
                    copiedLabel={t("copied")}
                  />
                </div>
              </div>
            ))}
              <a href={CONTACT.telegram.community.url} target="_blank" rel="noopener noreferrer" className="card-enterprise group flex flex-col">
                <div className="icon-badge-dark mb-3 h-10 w-10 group-hover:border-sky-300">
                  <Users className="h-5 w-5 text-sky-700" />
                </div>
                <div className="text-sm font-semibold text-slate-900">{t("community.title")}</div>
                <div className="mt-2 text-xs text-slate-600">{t("community.action")}</div>
                <div className="mt-auto pt-5 text-xs font-semibold text-sky-700">Telegram</div>
              </a>
          </div>
          <div className="mt-12 rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
              <MapPin className="h-5 w-5 shrink-0 text-sky-700" aria-hidden />
              {t("offices.title")}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {offices.map(({ key, label, address }) => (
                <div key={key} className="rounded-lg border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-sky-200 hover:bg-white">
                  <div className="text-sm font-semibold text-slate-900">{label}</div>
                  <div className="mt-2 text-sm text-slate-600">{address}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="surface-muted-band relative bg-slate-100 py-20 text-slate-900 lg:py-28" id="contact-managers">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <div className="mb-8 text-center">
              <h2 className="mb-4 text-3xl font-semibold tracking-tight text-slate-900 lg:text-4xl">{t("formTitle")}</h2>
              <p className="mx-auto max-w-2xl text-base text-slate-600">{t("formSubtitle")}</p>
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
