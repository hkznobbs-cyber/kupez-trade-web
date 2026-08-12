"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type ServiceBentoCardProps = {
  index: number;
  title: string;
  description: string;
  features: string[];
  graphic: React.ReactNode;
  reversed?: boolean;
  cta?: { label: string; href: string };
};

export function ServiceBentoCard({
  index,
  title,
  description,
  features,
  graphic,
  reversed = false,
  cta,
}: ServiceBentoCardProps) {
  const stepNum = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-xl border border-slate-800/80 bg-slate-900/60 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-lg hover:shadow-amber-500/10"
    >
      <div
        className={cn(
          "grid grid-cols-1 items-stretch gap-6 p-6 md:gap-8 md:p-8 lg:grid-cols-2",
          reversed && "lg:[direction:rtl] lg:*:[direction:ltr]"
        )}
      >
        <div className={cn("flex flex-col justify-center", reversed ? "lg:order-2" : "")}>
          <div className="mb-3 flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-accent-gold/70">
              {stepNum}
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-accent-gold/30 to-transparent" />
          </div>
          <h2 className="text-xl font-bold text-slate-50 md:text-2xl">{title}</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 md:text-base">{description}</p>
          <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-slate-300">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-gold/70" aria-hidden />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          {cta && (
            <div className="mt-6">
              <Link href={cta.href} className="btn-outline-gold">
                {cta.label}
              </Link>
            </div>
          )}
        </div>

        <div className={cn("flex items-center", reversed ? "lg:order-1" : "")}>{graphic}</div>
      </div>
    </motion.article>
  );
}
