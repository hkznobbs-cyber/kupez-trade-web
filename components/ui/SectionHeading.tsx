import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" && "mx-auto max-w-2xl text-center",
        className
      )}
    >
      {eyebrow && (
        <span className="mb-4 block font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
          {eyebrow}
        </span>
      )}
      <h2
        className={cn(
          "mb-4 text-3xl font-semibold tracking-tight text-zinc-50 lg:text-4xl",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-base text-zinc-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
