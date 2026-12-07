"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { SplitReveal } from "@/components/ui/SplitReveal";
import { Clock } from "@/components/ui/Clock";
import { Arrow } from "@/components/layout/Header";
import { HeroFilm } from "@/components/sections/HeroFilm";
import { BASES, CONTACT } from "@/lib/constants";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Drawn exchange mark. The ⇄ glyph in the tracked mono label reads as an equals sign. */
function ExchangeMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 22 14" width="22" height="14" aria-hidden className={cn("inline-block shrink-0 align-[-0.2em]", className)}>
      <path d="M1 3.5h15.5M13 1l4.8 2.5L13 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 10.5H5.5M9 8l-4.8 2.5L9 13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function KickerLine({ text }: { text: string }) {
  const parts = text.split("⇄");
  if (parts.length < 2) return <>{text}</>;
  const before = parts[0].trimEnd();
  const after = parts.slice(1).join("⇄").trimStart();
  const breakAt = after.search(/\s/);
  const place = breakAt === -1 ? after : after.slice(0, breakAt);
  const rest = breakAt === -1 ? "" : after.slice(breakAt);

  return (
    <span>
      <span className="whitespace-nowrap">
        {before}
        <span className="sr-only">⇄</span>
        <ExchangeMark className="mx-1.5 text-gold" />
        {place}
      </span>
      {rest}
    </span>
  );
}

export function Hero() {
  const t = useTranslations("hero");
  const reduce = useReducedMotion();

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <section id="top" className="relative">
      <div className="frame flex min-h-[100svh] flex-col pb-10 pt-[calc(var(--header-h)+1.5rem)]">
        <motion.div {...fade(0.1)} className="flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-4">
          <p className="label flex items-center gap-3">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
            <KickerLine text={t("kicker")} />
          </p>
          <div className="label flex items-center gap-5 text-ink/70">
            <span>
              {t("nanjing")} <Clock timeZone={BASES.china.timeZone} className="ml-1 text-ink" />
            </span>
            <span aria-hidden className="inline-flex items-center text-gold">
              <ExchangeMark />
            </span>
            <span>
              {t("moscow")} <Clock timeZone={BASES.russia.timeZone} className="ml-1 text-ink" />
            </span>
          </div>
        </motion.div>

        <div className="flex flex-1 items-center py-10 md:py-14">
          <SplitReveal
            as="h1"
            onMount
            delay={0.25}
            stagger={0.07}
            text={t("title")}
            className="display hero-title max-w-[14ch] text-[clamp(3.3rem,9.6vw,10.25rem)]"
          />
        </div>

        <div className="grid items-end gap-8 md:grid-cols-12">
          <motion.p {...fade(0.9)} className="max-w-xl text-[17px] leading-relaxed text-ink/75 md:col-span-6 lg:col-span-5">
            {t("lead")}
          </motion.p>
          <motion.div {...fade(1.05)} className="flex flex-wrap items-center gap-3 md:col-span-6 md:justify-end lg:col-span-7">
            <a
              href={CONTACT.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-ink py-4 pl-6 pr-5 text-[15px] font-medium text-paper transition-colors duration-300 hover:bg-gold"
            >
              {t("ctaPrimary")}
              <span className="grid h-7 w-7 place-items-center rounded-full bg-paper/10 transition-transform duration-500 ease-out-expo group-hover:rotate-45">
                <Arrow />
              </span>
            </a>
            <a href="#services" className="group inline-flex items-center gap-3 rounded-full border border-ink/20 px-6 py-4 text-[15px] font-medium transition-colors duration-300 hover:border-ink">
              {t("ctaSecondary")}
              <span className="transition-transform duration-500 ease-out-expo group-hover:translate-y-0.5">↓</span>
            </a>
          </motion.div>
        </div>
      </div>

      <HeroFilm alt={t("imageAlt")} />
      <div className="frame flex flex-wrap items-end justify-between gap-4 py-8 text-ink">
        <p className="display max-w-md text-3xl italic leading-tight md:text-4xl [&:lang(zh)]:not-italic">{t("caption")}</p>
        <p className="label text-ink-muted">
          {BASES.china.coords} → {BASES.russia.coords}
        </p>
      </div>
    </section>
  );
}
