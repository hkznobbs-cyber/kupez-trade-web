"use client";

import { motion, useReducedMotion } from "framer-motion";
import { revealGroups } from "@/lib/text";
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
  const groups = revealGroups(text);
  const Tag = motion[as];
  let glyphIndex = 0;

  return (
    <Tag className={cn("overflow-visible", className)} aria-label={text.replace(/\*/g, "")}>
      {groups.map((group, groupIndex) => (
        <span key={groupIndex} className={group.nowrap ? "whitespace-nowrap" : undefined}>
          {group.glyphs.map((glyph, index) => {
            const order = glyphIndex++;
            if (/^\s+$/.test(glyph.text)) {
              return <span key={index}>{glyph.text}</span>;
            }
            return (
              <motion.span
                key={index}
                className={cn("inline-block overflow-visible", glyph.accent && "accent")}
                initial={{ opacity: 0, y: reduce ? 0 : "0.22em" }}
                {...(onMount
                  ? { animate: { opacity: 1, y: 0 } }
                  : {
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true, margin: "0px 0px -12% 0px" },
                    })}
                transition={{
                  duration: reduce ? 0.4 : 1.1,
                  ease: EASE,
                  delay: delay + order * stagger,
                }}
              >
                {glyph.text}
              </motion.span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
