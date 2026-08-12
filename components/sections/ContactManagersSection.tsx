"use client";

import { useTranslations } from "next-intl";
import { Users, Mail } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { AmbientMeshBackground } from "@/components/ui/AmbientMeshBackground";
import { CONTACT } from "@/lib/constants";

const emailChannels = [
  { key: "commercial" as const, email: CONTACT.emails.commercial.email },
  { key: "suppliers" as const, email: CONTACT.emails.suppliers.email },
  { key: "press" as const, email: CONTACT.emails.press.email },
];

export function ContactManagersSection() {
  const t = useTranslations("contactManagers");

  return (
    <section className="section-muted relative py-20 md:py-28" id="contact-managers">
      <AmbientMeshBackground variant="subtle" />
      <div className="container relative mx-auto px-4">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} dark />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            {emailChannels.map(({ key, email }) => (
              <div key={key} className="glass-card group !p-5">
                <div className="icon-badge-dark mb-3 h-9 w-9 group-hover:border-accent-gold/40">
                  <Mail className="h-4 w-4 text-accent-gold/70" strokeWidth={1.5} />
                </div>
                <div className="text-sm font-semibold text-slate-50">{t(`channels.${key}.title`)}</div>
                <div className="mt-1 text-xs text-slate-400">{t(`channels.${key}.description`)}</div>
                <div className="mt-3">
                  <CopyEmailButton
                    email={email}
                    label={email}
                    copiedLabel={t("copied")}
                    className="!px-0 !py-1 text-xs text-slate-300 hover:!text-accent-gold/80"
                  />
                </div>
              </div>
            ))}

            <a
              href={CONTACT.telegram.community.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card group flex items-center gap-4 !p-5"
            >
              <div className="icon-badge-muted h-10 w-10 shrink-0 group-hover:border-accent-gold/30">
                <Users className="h-5 w-5 text-slate-300" />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-50">{t("community.title")}</div>
                <div className="mt-0.5 text-xs text-slate-400">{t("community.action")}</div>
              </div>
            </a>
          </div>

          <div className="form-panel-dark">
            <h3 className="mb-1 text-lg font-semibold text-slate-50">{t("formTitle")}</h3>
            <div className="mb-6 text-sm text-slate-400">{t("formSubtitle")}</div>
            <ContactForm id="home-contact-form" />
          </div>
        </div>
      </div>
    </section>
  );
}
