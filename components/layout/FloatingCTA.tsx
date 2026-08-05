"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Mail, Send, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const TELEGRAM_URL = "https://t.me/kjim2036";
const EMAIL = "hkznobbs@gmail.com";

export function FloatingCTA() {
  const t = useTranslations("floatingCta");
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
      <a
        href={TELEGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#229ED9] text-white shadow-lg transition hover:scale-105 sm:h-auto sm:w-auto sm:gap-2 sm:rounded-full sm:px-4 sm:py-2.5"
        aria-label={t("telegram")}
      >
        <Send className="h-4 w-4" />
        <span className="hidden text-sm font-medium sm:inline">{t("telegram")}</span>
      </a>

      <button
        type="button"
        onClick={handleCopyEmail}
        className={cn(
          "flex h-11 w-11 items-center justify-center rounded-full border shadow-lg transition hover:scale-105 sm:h-auto sm:w-auto sm:gap-2 sm:rounded-full sm:px-4 sm:py-2.5",
          copied
            ? "border-emerald-400/50 bg-emerald-50 text-emerald-700"
            : "border-gold/40 bg-white text-navy-deep hover:border-gold"
        )}
        aria-label={t("email")}
      >
        {copied ? (
          <Check className="h-4 w-4" />
        ) : (
          <Mail className="h-4 w-4" />
        )}
        <span className="hidden text-sm font-medium sm:inline">
          {copied ? t("copied") : t("email")}
        </span>
      </button>
    </div>
  );
}
