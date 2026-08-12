"use client";

import { useTranslations } from "next-intl";
import { MessageCircle } from "lucide-react";
import { CONTACT } from "@/lib/constants";

export function FloatingCTA() {
  const t = useTranslations("floatingCta");

  return (
    <div className="fixed bottom-3 right-3 z-50 sm:bottom-6 sm:right-6">
      <a
        href={CONTACT.telegram.community.url}
        target="_blank"
        rel="noopener noreferrer"
        className="float-cta-community group"
        aria-label={t("consultation")}
      >
        <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-ocean-muted/30 ring-1 ring-ocean-muted/50 transition-all duration-300 ease-out group-hover:ring-accent-gold/40">
          <MessageCircle className="h-4 w-4 text-slate-300" />
        </div>
        <div className="relative min-w-0">
          <div className="whitespace-nowrap text-xs font-semibold text-slate-50 sm:text-sm">{t("consultation")}</div>
        </div>
      </a>
    </div>
  );
}
