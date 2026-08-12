import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
};

export function SectionHeading({
  title,
  subtitle,
  align = "center",
  dark = false,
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
      <div
        className={cn(
          "gold-accent-line mb-4",
          align === "center" && "mx-auto"
        )}
      />
      <h2
        className={cn(
          "text-2xl font-bold tracking-tight md:text-3xl",
          dark ? "text-slate-50" : "text-studio-ink"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <div
          className={cn(
            "mt-3 text-base md:text-lg",
            dark ? "text-slate-300" : "text-slate-600"
          )}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
}
