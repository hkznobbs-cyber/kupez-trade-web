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
        <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20 transition-all duration-200 ease-out group-hover:ring-sky-300/70">
          <MessageCircle className="h-4 w-4 text-sky-200" />
        </div>
        <div className="relative min-w-0">
          <div className="whitespace-nowrap text-xs font-semibold text-zinc-50 sm:text-sm">{t("consultation")}</div>
        </div>
      </a>
    </div>
  );
}
