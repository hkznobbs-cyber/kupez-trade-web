"use client";

import { cn } from "@/lib/utils";

type AmbientMeshBackgroundProps = {
  variant?: "dark" | "light" | "subtle";
  className?: string;
};

export function AmbientMeshBackground({
  variant = "dark",
  className,
}: AmbientMeshBackgroundProps) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      <div
        className={cn(
          "ambient-blob ambient-blob-1",
          variant === "light" && "opacity-[0.12]",
          variant === "subtle" && "opacity-[0.18]"
        )}
      />
      <div
        className={cn(
          "ambient-blob ambient-blob-2",
          variant === "light" && "opacity-[0.1]",
          variant === "subtle" && "opacity-[0.15]"
        )}
      />
      <div
        className={cn(
          "ambient-blob ambient-blob-3",
          variant === "light" && "opacity-[0.08]",
          variant === "subtle" && "opacity-[0.12]"
        )}
      />
      <div
        className={cn(
          "ambient-blob ambient-blob-4",
          variant === "light" && "opacity-[0.1]",
          variant === "subtle" && "opacity-[0.14]"
        )}
      />
    </div>
  );
}
