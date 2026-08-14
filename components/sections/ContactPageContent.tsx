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
      <section className="section-light relative py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {emailChannels.map(({ key, email }) => (
              <div key={key} className="card-enterprise group">
                <div className="icon-badge-dark mb-3 h-10 w-10 group-hover:border-emerald-400/40">
                  <Mail className="h-5 w-5 text-emerald-400" strokeWidth={1.5} />
                </div>
                <div className="text-sm font-semibold text-zinc-50">{t(`channels.${key}.title`)}</div>
                <div className="mt-1 text-xs text-zinc-500">{t(`channels.${key}.description`)}</div>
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
              <div className="icon-badge-dark mb-3 h-10 w-10 group-hover:border-emerald-400/40">
                <Users className="h-5 w-5 text-emerald-400" />
              </div>
              <div className="text-sm font-semibold text-zinc-50">{t("community.title")}</div>
              <div className="mt-2 text-xs text-zinc-500">{t("community.action")}</div>
            </a>
          </div>

          <div className="mt-12 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 backdrop-blur-md md:p-8">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-zinc-50">
              <MapPin className="h-5 w-5 shrink-0 text-zinc-500" aria-hidden />
              {t("offices.title")}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {offices.map(({ key, label, address }) => (
                <div key={key} className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5 transition-all duration-200 hover:border-zinc-700/80 hover:bg-zinc-900/60">
                  <div className="text-sm font-semibold text-zinc-50">{label}</div>
                  <div className="mt-2 text-sm text-zinc-400">{address}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-muted relative py-24 lg:py-32" id="contact-managers">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="mx-auto max-w-2xl">
            <div className="mb-8 text-center">
              <span className="mb-4 block font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">{t("community.title")}</span>
              <h2 className="mb-4 text-3xl font-semibold tracking-tight text-zinc-50 lg:text-4xl">{t("formTitle")}</h2>
              <p className="mx-auto max-w-2xl text-base text-zinc-400">{t("formSubtitle")}</p>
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
