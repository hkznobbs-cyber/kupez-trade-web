import { cn } from "@/lib/utils";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  className?: string;
};

export function PageHero({ title, subtitle, eyebrow, className }: PageHeroProps) {
  return (
    <section className={cn("section-navy border-b border-white/15", className)}>
      <div className="max-w-7xl relative mx-auto px-6 py-16 lg:px-8 lg:py-20">
        <div className="max-w-5xl">
          {eyebrow && <div className="accent-tag mb-3">{eyebrow}</div>}
          <div className="gold-accent-line mb-6" />
          <h1 className="text-balance text-4xl font-semibold leading-[1.02] text-white md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl border-l border-sky-300/50 pl-5 text-base leading-relaxed text-slate-200 md:text-lg">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
