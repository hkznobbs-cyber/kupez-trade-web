"use client";

import { useCallback, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

type CopyEmailButtonProps = {
  email: string;
  label: string;
  copiedLabel?: string;
  className?: string;
};

export function CopyEmailButton({
  email,
  label,
  copiedLabel = "Copied!",
  className,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }, [email]);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleCopy}
          className={cn(
          "group flex w-full items-center gap-2 rounded-xl border border-transparent px-2 py-1.5 text-left text-sm text-zinc-300 transition-all duration-200 ease-out hover:border-emerald-400/40 hover:bg-zinc-800 hover:text-zinc-200",
          className
        )}
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden />
        ) : (
          <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden />
        )}
        <span className="flex-1 truncate">
          {label} · {email}
        </span>
        {!copied && (
          <Copy className="h-3 w-3 shrink-0 opacity-0 transition group-hover:opacity-60" aria-hidden />
        )}
      </button>

      <div
        role="status"
        aria-live="polite"
        className={cn(
          "pointer-events-none absolute -top-10 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-xl border border-emerald-500/30 bg-zinc-900/95 px-3 py-1.5 text-xs font-medium text-emerald-300 shadow-lg backdrop-blur-md transition-all duration-200",
          copied ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
        )}
      >
        {copiedLabel}
      </div>
    </div>
  );
}
