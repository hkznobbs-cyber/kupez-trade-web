"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type Props = {
  value: string;
  label: string;
  copiedLabel: string;
  className?: string;
};

export function CopyButton({ value, label, copiedLabel, className }: Props) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${value}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "label border-soft rounded-full border px-3 py-1.5 transition-colors duration-300 hover:border-gold hover:text-gold",
        copied && "border-gold text-gold",
        className
      )}
      aria-live="polite"
    >
      {copied ? copiedLabel : label}
    </button>
  );
}
