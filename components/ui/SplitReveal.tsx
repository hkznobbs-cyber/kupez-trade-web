"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { tokenize } from "@/lib/text";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  /** animate immediately on mount instead of when scrolled into view */
  onMount?: boolean;
  delay?: number;
  stagger?: number;
};

const EASE = [0.16, 1, 0.3, 1] as const;

export function SplitReveal({ text, className, as = "h2", onMount = false, delay = 0, stagger = 0.06 }: Props) {
  const reduce = useReducedMotion();
  const tokens = tokenize(text);
  const Tag = motion[as];

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const word: Variants = {
    hidden: { y: reduce ? 0 : "105%", opacity: reduce ? 0 : 1 },
    show: { y: 0, opacity: 1, transition: { duration: reduce ? 0.4 : 1.1, ease: EASE } },
  };

  const trigger = onMount
    ? { initial: "hidden", animate: "show" }
    : { initial: "hidden", whileInView: "show", viewport: { once: true, margin: "0px 0px -12% 0px" } };

  return (
    <Tag className={className} aria-label={text.replace(/\*/g, "")} variants={container} {...trigger}>
      {tokens.map((token, index) => (
        <span key={index} aria-hidden className="inline">
          <span className="-mb-[0.14em] -mr-[0.08em] inline-block overflow-hidden pb-[0.14em] pr-[0.08em] align-top">
            <motion.span variants={word} className={cn("inline-block will-change-transform", token.accent && "accent")}>
              {token.text}
            </motion.span>
          </span>
          {token.space ? " " : null}
        </span>
      ))}
    </Tag>
  );
}
