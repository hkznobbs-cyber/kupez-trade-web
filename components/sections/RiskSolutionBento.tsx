"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import {
  BadgeCheck,
  Building2,
  Check,
  CircleCheck,
  FileCheck2,
  Landmark,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";
import { AmbientMeshBackground } from "@/components/ui/AmbientMeshBackground";
import { cn } from "@/lib/utils";

const riskKeys = ["factories", "quality", "payments", "customs"] as const;

type RiskKey = (typeof riskKeys)[number];
type VisualLabels = Record<string, string>;

function RadarVisual({ labels }: { labels: VisualLabels }) {
  return (
    <div className="risk-visual risk-radar" aria-hidden>
      <div className="risk-radar-grid" />
      <div className="risk-radar-ring risk-radar-ring-outer" />
      <div className="risk-radar-ring risk-radar-ring-inner" />
      <div className="risk-radar-sweep" />
      <div className="risk-radar-target">
        <ShieldCheck className="h-8 w-8 text-emerald-300" strokeWidth={1.5} />
      </div>
      <div className="risk-status-badge bottom-5 left-5">
        <BadgeCheck className="h-4 w-4" />
        {labels.status}
      </div>
      <div className="absolute right-5 top-5 flex items-center gap-2 text-xs text-slate-400">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.8)]" />
        {labels.registry}
      </div>
    </div>
  );
}

function QualityVisual({ labels }: { labels: VisualLabels }) {
  const checks = [labels.sample, labels.production, labels.loading];

  return (
    <div className="risk-visual" aria-hidden>
      <div className="absolute inset-y-0 left-[38%] w-px bg-slate-800/80" />
      <div className="quality-scan-line" />
      <div className="grid h-full grid-cols-[0.62fr_1fr] items-center gap-5 p-5 sm:p-7">
        <div className="relative flex aspect-square items-center justify-center border border-slate-700/70 bg-slate-950/30">
          <ScanSearch className="h-12 w-12 text-slate-300" strokeWidth={1.25} />
          <span className="absolute left-3 top-3 h-3 w-3 border-l border-t border-emerald-400/70" />
          <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-emerald-400/70" />
        </div>
        <div className="space-y-3">
          {checks.map((check, index) => (
            <motion.div
              key={check}
              initial={{ opacity: 0.45, x: 8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.35 }}
              className="flex items-center justify-between border-b border-slate-800/80 pb-2 text-xs text-slate-300"
            >
              <span>{check}</span>
              <CircleCheck className="h-4 w-4 text-emerald-300" />
            </motion.div>
          ))}
          <div className="inline-flex items-center gap-2 border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-xs text-emerald-300">
            <Check className="h-3.5 w-3.5" />
            {labels.status}
          </div>
        </div>
      </div>
    </div>
  );
}

function LegalVisual({ labels }: { labels: VisualLabels }) {
  return (
    <div className="risk-visual" aria-hidden>
      <div className="absolute inset-0 risk-document-grid" />
      <div className="relative grid h-full grid-cols-[1fr_auto] items-center gap-4 p-5 sm:p-7">
        <div>
          <div className="mb-5 flex items-center gap-3 text-xs text-slate-400">
            <Landmark className="h-4 w-4 text-slate-300" />
            {labels.contract}
          </div>
          <div className="text-4xl font-semibold text-slate-100">20%</div>
          <div className="mt-1 text-xs text-emerald-300">{labels.nds}</div>
          <div className="mt-5 h-px w-full bg-slate-800" />
          <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
            <Building2 className="h-3.5 w-3.5" />
            {labels.payment}
          </div>
        </div>
        <motion.div
          whileHover={{ rotate: -4, scale: 1.03 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="legal-stamp"
        >
          <span className="text-[11px] text-slate-400">{labels.entity}</span>
          <strong className="text-lg font-semibold text-accent-gold">ООО</strong>
          <span className="text-[10px] text-slate-500">{labels.approved}</span>
        </motion.div>
      </div>
    </div>
  );
}

function CustomsVisual({ labels }: { labels: VisualLabels }) {
  return (
    <div className="risk-visual" aria-hidden>
      <div className="customs-release-glow" />
      <div className="relative flex h-full items-center justify-center p-5 sm:p-7">
        <div className="customs-certificate">
          <div className="flex items-start justify-between border-b border-slate-700/70 pb-4">
            <div>
              <div className="text-xs text-slate-500">{labels.certificate}</div>
              <div className="mt-1 text-3xl font-semibold text-slate-100">EAC</div>
            </div>
            <FileCheck2 className="h-8 w-8 text-emerald-300" strokeWidth={1.4} />
          </div>
          <div className="mt-4 flex items-center justify-between gap-4">
            <div className="text-xs leading-relaxed text-slate-400">{labels.documents}</div>
            <div className="risk-status-badge static shrink-0">
              <ShieldCheck className="h-4 w-4" />
              {labels.status}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const visuals: Record<RiskKey, (props: { labels: VisualLabels }) => React.ReactNode> = {
  factories: RadarVisual,
  quality: QualityVisual,
  payments: LegalVisual,
  customs: CustomsVisual,
};

type RiskSolutionBentoProps = {
  compact?: boolean;
  className?: string;
};

export function RiskSolutionBento({ compact = false, className }: RiskSolutionBentoProps) {
  const t = useTranslations("riskSolution");

  return (
    <section
      id="risk-solutions"
      className={cn("section-navy relative border-y border-slate-800/70", className)}
    >
      <AmbientMeshBackground variant="subtle" />
      <div className={cn("container relative mx-auto px-4", compact ? "py-16 md:py-20" : "py-20 md:py-28")}>
        <div className="mb-10 grid items-end gap-6 md:grid-cols-[0.7fr_1.3fr] md:gap-12 lg:mb-14">
          <div>
            <div className="mb-4 flex items-center gap-3 text-sm text-accent-gold/80">
              <span className="h-px w-8 bg-accent-gold/50" />
              {t("eyebrow")}
            </div>
            <h2 className="text-balance text-4xl font-semibold leading-[1.02] text-slate-50 md:text-5xl lg:text-6xl">
              {t("title")}
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-relaxed text-slate-400 md:pb-1 md:text-lg">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid border-l border-t border-slate-800/80 lg:grid-cols-2">
          {riskKeys.map((key, index) => {
            const Visual = visuals[key];
            const labels = t.raw(`items.${key}.visual`) as VisualLabels;

            return (
              <motion.article
                key={key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="group relative grid min-h-[560px] border-b border-r border-slate-800/80 bg-slate-900/45 backdrop-blur-md transition-all duration-300 ease-out hover:z-10 hover:border-accent-gold/45 hover:bg-slate-900/65 hover:shadow-[0_18px_50px_rgba(197,160,89,0.08)] sm:min-h-[530px]"
              >
                <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                  <div className="mb-8 flex items-center justify-between gap-4">
                    <span className="text-sm text-slate-500">0{index + 1}</span>
                    <span className="border border-rose-400/20 bg-rose-400/[0.05] px-2.5 py-1 text-xs text-rose-200/75">
                      {t("riskLabel")}
                    </span>
                  </div>
                  <h3 className="text-2xl font-semibold leading-tight text-slate-50 md:text-3xl">
                    {t(`items.${key}.title`)}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-400 md:text-base">
                    {t(`items.${key}.problem`)}
                  </p>

                  <div className="mt-7 border-t border-slate-800/80 pt-6">
                    <div className="mb-3 flex items-center gap-3 text-xs text-emerald-300">
                      <span className="flex h-7 w-7 items-center justify-center border border-emerald-400/30 bg-emerald-400/10">
                        <Check className="h-4 w-4" />
                      </span>
                      {t("solutionLabel")}
                    </div>
                    <p className="text-sm leading-relaxed text-slate-300 md:text-base">
                      <strong className="font-semibold text-slate-50">
                        {t(`items.${key}.solutionTitle`)}
                      </strong>{" "}
                      {t(`items.${key}.solution`)}
                    </p>
                  </div>
                </div>

                <div className="self-end border-t border-slate-800/80 p-3 transition-all duration-300 ease-out group-hover:-translate-y-1.5 sm:p-4">
                  <Visual labels={labels} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
