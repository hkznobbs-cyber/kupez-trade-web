"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowRight,
  BadgeCheck,
  Factory,
  FileCheck2,
  FileSignature,
  Landmark,
  ReceiptText,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { RiskSolutionBento } from "@/components/sections/RiskSolutionBento";
import { ServiceBentoCard } from "@/components/sections/services/ServiceBentoCard";
import {
  SupplierRadarPanel,
  FactoryMatchPanel,
  LegalStampPanel,
  CustomsPassPanel,
  LogisticsRoutePanel,
} from "@/components/sections/services/ServiceTechPanels";

const FEATURE_KEYS = ["0", "1", "2", "3"] as const;
const DOCUMENT_KEYS = ["upd", "contract", "declaration", "marking"] as const;
const DOCUMENT_ICONS = [ReceiptText, Landmark, FileCheck2, BadgeCheck];
const PIPELINE_KEYS = ["request", "audit", "contract", "delivery"] as const;
const PIPELINE_ICONS = [ReceiptText, Factory, FileSignature, Truck];

const GRAPHIC_LABEL_KEYS = {
  supplierVerification: ["badge", "risk", "authentic"],
  consulting: ["nodeCn", "nodeFactory", "nodeAlt", "nodeTop", "matchScore"],
  legal: ["ndsTitle", "ndsSubtitle", "line1", "line2", "stampShort", "stampHover"],
  customs: ["passTitle", "passHover"],
  logistics: ["nodeWarehouseCn", "nodeBorder", "nodeWarehouseRu", "modeSea", "modeRail", "modeRoad", "modes"],
} as const;

const SERVICE_ORDER = [
  { id: "supplierVerification", panel: SupplierRadarPanel, reversed: false, cta: true },
  { id: "consulting", panel: FactoryMatchPanel, reversed: true, cta: false },
  { id: "legal", panel: LegalStampPanel, reversed: false, cta: false },
  { id: "customs", panel: CustomsPassPanel, reversed: true, cta: false },
  { id: "logistics", panel: LogisticsRoutePanel, reversed: false, cta: false },
] as const;

type ServiceId = (typeof SERVICE_ORDER)[number]["id"];

export function ServicesPageContent() {
  const t = useTranslations("servicesPage");
  const locale = useLocale();
  const financialSectionRef = useRef<HTMLElement>(null);
  const financialSectionInView = useInView(financialSectionRef, {
    once: true,
    margin: "-100px",
  });
  const [ndsCounter, setNdsCounter] = useState(0);
  const [stampVisible, setStampVisible] = useState(false);

  useEffect(() => {
    if (locale !== "ru" || !financialSectionInView) return;

    const counterAnimation = animate(0, 20, {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => setNdsCounter(Math.round(value)),
      onComplete: () => setStampVisible(true),
    });

    return () => counterAnimation.stop();
  }, [financialSectionInView, locale]);

  const handleRiskSpotlight = (event: React.MouseEvent<HTMLDivElement>) => {
    const card = (event.target as HTMLElement).closest<HTMLElement>(
      "#risk-solutions article"
    );
    if (!card) return;

    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
    card.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
    card.style.setProperty("--spotlight-opacity", "1");
  };

  const clearRiskSpotlight = (event: React.MouseEvent<HTMLDivElement>) => {
    event.currentTarget
      .querySelectorAll<HTMLElement>("#risk-solutions article")
      .forEach((card) => card.style.setProperty("--spotlight-opacity", "0"));
  };

  return (
    <>
      <div
        className="risk-spotlight-scope"
        onMouseMove={handleRiskSpotlight}
        onMouseLeave={clearRiskSpotlight}
      >
        <RiskSolutionBento compact />
      </div>
      {locale === "ru" && (
        <section className="surface-light-band relative border-b border-slate-200 bg-[var(--color-bg-base)] py-20 text-slate-900 lg:py-28">
          <div className="max-w-7xl relative mx-auto px-6 lg:px-8">
            <div className="mb-10 max-w-3xl">
              <h2 className="text-balance text-3xl font-semibold leading-[1.06] text-slate-900 md:text-4xl">
                {t("interactiveWorkflow.title")}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
                {t("interactiveWorkflow.subtitle")}
              </p>
            </div>

            <div className="relative grid border-l border-t border-slate-200 md:grid-cols-4">

              {PIPELINE_KEYS.map((key, index) => {
                const Icon = PIPELINE_ICONS[index];

                return (
                  <article
                    key={key}
                    className="group relative min-h-[230px] border-b border-r border-slate-200 bg-white p-6 transition-all duration-200 ease-out hover:bg-slate-50"
                  >
                    <div className="relative z-10 mb-10 flex items-center justify-between gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-sm text-slate-500 transition-colors group-hover:border-sky-300 group-hover:text-sky-700">
                        0{index + 1}
                      </span>
                      {index < PIPELINE_KEYS.length - 1 && (
                        <ArrowRight className="h-4 w-4 text-zinc-600 md:hidden" aria-hidden />
                      )}
                    </div>
                    <Icon className="mb-4 h-5 w-5 text-slate-500 transition-colors duration-200 group-hover:text-sky-600" strokeWidth={1.5} aria-hidden />
                    <h3 className="text-lg font-semibold leading-snug text-slate-900">
                      {t(`interactiveWorkflow.steps.${key}`)}
                    </h3>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
      {locale === "ru" && (
        <section
          ref={financialSectionRef}
          className="surface-muted-band relative border-b border-slate-200 bg-slate-100 py-20 text-slate-900 lg:py-28"
        >
          <div className="max-w-7xl relative mx-auto px-6 lg:px-8">
            <div className="mb-10 max-w-3xl">
              <div>
                <div className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
                  {t("financialGuarantees.eyebrow")}
                </div>
                <h2 className="text-balance text-3xl font-semibold leading-[1.06] text-slate-900 md:text-4xl">
                  {t("financialGuarantees.title")}
                </h2>
              </div>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
                {t("financialGuarantees.subtitle")}
              </p>
            </div>

            <div className="grid border-l border-t border-slate-200 md:grid-cols-2 xl:grid-cols-4">
              {DOCUMENT_KEYS.map((key, index) => {
                const Icon = DOCUMENT_ICONS[index];

                return (
                  <motion.article
                    key={key}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.4, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    className="group min-h-[250px] border-b border-r border-slate-200 bg-white p-6 transition-all duration-200 ease-out hover:bg-slate-50 md:p-7"
                  >
                    <div className="mb-10 flex items-center justify-between gap-4">
                      <span className="text-sm text-slate-500">0{index + 1}</span>
                      <span className="flex h-10 w-10 items-center justify-center border border-slate-200 bg-slate-50 text-slate-500 transition-colors group-hover:border-sky-300 group-hover:text-sky-700">
                        <Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden />
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold leading-snug text-slate-900">
                      {t(`financialGuarantees.documents.${key}.title`)}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {t(`financialGuarantees.documents.${key}.description`)}
                    </p>
                    {key === "upd" && (
                      <div className="mt-7 flex min-h-24 items-end justify-between gap-4 border-t border-slate-200 pt-5">
                        <div>
                          <motion.div
                            className="text-4xl font-semibold text-sky-700 tabular-nums"
                            aria-label={t("financialGuarantees.counterLabel")}
                          >
                            {ndsCounter}%
                          </motion.div>
                          <div className="mt-1 text-xs text-slate-500">НДС</div>
                        </div>
                        <motion.div
                          initial={false}
                          animate={
                            stampVisible
                              ? { opacity: 1, scale: 1, rotate: -4 }
                              : { opacity: 0, scale: 0.86, rotate: -9 }
                          }
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                          className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border border-dashed border-sky-300 bg-sky-50 text-center"
                          aria-hidden={!stampVisible}
                        >
                          <span className="text-[10px] font-semibold text-sky-700">
                            {t("financialGuarantees.stamp.approved")}
                          </span>
                          <span className="my-1 h-px w-10 bg-sky-300" />
                          <span className="max-w-[72px] text-[10px] leading-tight text-slate-500">
                            {t("financialGuarantees.stamp.entity")}
                          </span>
                        </motion.div>
                      </div>
                    )}
                  </motion.article>
                );
              })}
            </div>

            <div className="mt-6 flex items-start gap-3 border border-sky-200 bg-sky-50 px-5 py-4 text-sm leading-relaxed text-slate-600 md:items-center">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-sky-700 md:mt-0" strokeWidth={1.5} aria-hidden />
              <p>{t("financialGuarantees.legalNote")}</p>
            </div>
          </div>
        </section>
      )}
      <section className="surface-light-band relative border-b border-slate-200 bg-[var(--color-bg-base)] py-20 text-slate-900 lg:py-28">
        <div className="max-w-7xl relative mx-auto px-6 lg:px-8">
          <div className="mb-12 max-w-3xl md:mb-16">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
              {t("details.eyebrow")}
            </div>
            <h2 className="text-balance text-3xl font-semibold leading-[1.06] text-slate-900 md:text-4xl">
              {t("details.title")}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
              {t("details.subtitle")}
            </p>
          </div>
          <div className="space-y-8 md:space-y-10">
        {SERVICE_ORDER.map(({ id, panel: Panel, reversed, cta }, index) => {
          const isFeatured = id === "supplierVerification";
          const title = isFeatured
            ? t("supplierVerification.title")
            : t(`items.${id}.title`);
          const description = isFeatured
            ? t("supplierVerification.description")
            : t(`items.${id}.description`);
          const features = FEATURE_KEYS.map((i) =>
            isFeatured
              ? t(`supplierVerification.features.${i}`)
              : t(`items.${id}.features.${i}`)
          );

          const labelKeys = GRAPHIC_LABEL_KEYS[id as ServiceId];
          const labels = Object.fromEntries(
            labelKeys.map((key) => [key, t(`graphics.${id}.${key}`)])
          );

          return (
            <ServiceBentoCard
              key={id}
              index={index}
              title={title}
              description={description}
              features={features}
              reversed={reversed}
              graphic={<Panel labels={labels} />}
              cta={
                cta
                  ? { label: t("supplierVerification.cta"), href: "/contact" }
                  : undefined
              }
            />
          );
          })}
          </div>
        </div>
      </section>
      <style jsx global>{`
        .risk-spotlight-scope #risk-solutions article {
          --spotlight-x: 50%;
          --spotlight-y: 50%;
          --spotlight-opacity: 0;
        }

        .risk-spotlight-scope #risk-solutions article::before {
          content: "";
          position: absolute;
          inset: -1px;
          z-index: 30;
          padding: 1px;
          pointer-events: none;
          opacity: var(--spotlight-opacity);
          background: radial-gradient(
            180px circle at var(--spotlight-x) var(--spotlight-y),
            var(--color-accent-shadow),
            var(--color-accent-shadow) 28%,
            transparent 68%
          );
          -webkit-mask:
            linear-gradient(var(--color-text-inverse) 0 0) content-box,
            linear-gradient(var(--color-text-inverse) 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          transition: opacity 180ms ease-out;
          will-change: opacity;
        }

        @media (hover: none), (prefers-reduced-motion: reduce) {
          .risk-spotlight-scope #risk-solutions article::before {
            display: none;
          }
        }
      `}</style>
    </>
  );
}
