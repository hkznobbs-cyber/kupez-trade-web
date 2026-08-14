"use client";

import { useTranslations } from "next-intl";
import { Mail, Users } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { CONTACT } from "@/lib/constants";

const emailChannels = [
  { key: "commercial" as const, email: CONTACT.emails.commercial.email },
  { key: "suppliers" as const, email: CONTACT.emails.suppliers.email },
  { key: "press" as const, email: CONTACT.emails.press.email },
];

export function ContactManagersSection() {
  const t = useTranslations("contactManagers");

  return (
    <section className="relative overflow-hidden bg-zinc-900 py-24 lg:py-32" id="contact-managers">
      <div className="pointer-events-none absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-emerald-400/[0.05] blur-[120px]" aria-hidden />
      <div className="max-w-7xl relative mx-auto px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="mb-4 block font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">{t("community.title")}</span>
          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-zinc-50 lg:text-4xl">{t("title")}</h2>
          <p className="max-w-2xl text-base text-zinc-400">{t("subtitle")}</p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div className="border-t border-zinc-800/80">
            {emailChannels.map(({ key, email }) => (
              <div key={key} className="group grid gap-4 border-b border-zinc-800/80 py-6 sm:grid-cols-[1fr_auto] sm:items-center">
                <div className="flex gap-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" strokeWidth={1.5} />
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-100">{t(`channels.${key}.title`)}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-500">{t(`channels.${key}.description`)}</p>
                  </div>
                </div>
                <CopyEmailButton email={email} label={email} copiedLabel={t("copied")} className="justify-self-start text-xs text-zinc-300 hover:!text-emerald-400 sm:justify-self-end" />
              </div>
            ))}

            <a
              href={CONTACT.telegram.community.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 border-b border-zinc-800/80 py-6 text-zinc-300 transition-colors hover:text-emerald-400"
            >
              <span className="flex items-center gap-4">
                <Users className="h-5 w-5 text-emerald-400" strokeWidth={1.5} />
                <span className="text-sm font-semibold">{t("community.title")}</span>
              </span>
              <span className="text-xs">{t("community.action")}</span>
            </a>
          </div>

          <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 backdrop-blur-md transition-all duration-200 hover:border-zinc-700/80 hover:bg-zinc-900/60 sm:p-8 lg:p-10">
            <h3 className="text-2xl font-semibold tracking-tight text-zinc-50">{t("formTitle")}</h3>
            <p className="mb-7 mt-2 text-sm leading-relaxed text-zinc-400">{t("formSubtitle")}</p>
            <ContactForm id="home-contact-form" />
          </div>
        </div>
      </div>
    </section>
  );
}
