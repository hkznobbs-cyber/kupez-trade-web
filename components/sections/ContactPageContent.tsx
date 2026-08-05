import { getTranslations } from "next-intl/server";
import { Send, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";

const TELEGRAM_URL = "https://t.me/kjim2036";
const EMAIL = "hkznobbs@gmail.com";

export async function ContactPageContent() {
  const t = await getTranslations("contactPage");

  const channels = [
    {
      icon: Send,
      label: t("telegram.label"),
      value: t("telegram.value"),
      href: TELEGRAM_URL,
      action: t("telegram.action"),
      external: true,
    },
    {
      icon: Mail,
      label: t("email.label"),
      value: t("email.value"),
      href: `mailto:${EMAIL}`,
      action: t("email.action"),
      external: false,
    },
  ] as const;

  const offices = [
    { key: "china" as const, label: t("offices.china.label"), address: t("offices.china.address") },
    { key: "russia" as const, label: t("offices.russia.label"), address: t("offices.russia.address") },
  ];

  return (
    <>
      <section className="section-light py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-2">
            {channels.map(({ icon: Icon, label, value, href, action, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="card-enterprise group flex flex-col"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-md border border-gold/30 bg-surface-muted">
                  <Icon className="h-6 w-6 text-navy-deep" strokeWidth={1.5} aria-hidden />
                </div>
                <div className="mt-4 text-sm font-medium text-slate-500">{label}</div>
                <div className="mt-1 text-xl font-semibold text-navy-deep group-hover:text-gold-muted">
                  {value}
                </div>
                <span className="mt-4 text-sm font-medium text-gold-muted">{action} →</span>
              </a>
            ))}
          </div>

          <div className="mt-12 rounded-lg border border-slate-200 bg-surface-muted p-6 md:p-8">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-navy-deep">
              <MapPin className="h-5 w-5 shrink-0 text-gold-muted" aria-hidden />
              {t("offices.title")}
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {offices.map(({ key, label, address }) => (
                <div
                  key={key}
                  className="rounded-md border border-slate-200 bg-white p-5"
                >
                  <div className="text-sm font-semibold text-navy-deep">{label}</div>
                  <div className="mt-2 text-sm text-slate-600">{address}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-muted py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl">
            <div className="mb-8 text-center">
              <div className="gold-accent-line mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-navy-deep md:text-3xl">
                {t("formTitle")}
              </h2>
              <div className="mt-3 text-slate-600">{t("formSubtitle")}</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <ContactForm id="contact-page-form" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
