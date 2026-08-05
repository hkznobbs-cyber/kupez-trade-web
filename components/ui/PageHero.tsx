import { cn } from "@/lib/utils";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  className?: string;
};

export function PageHero({ title, subtitle, eyebrow, className }: PageHeroProps) {
  return (
    <section className={cn("section-navy border-b border-white/10", className)}>
      <div className="container mx-auto px-4 py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          {eyebrow && (
            <div className="mb-3 text-sm font-medium uppercase tracking-widest text-gold">
              {eyebrow}
            </div>
          )}
          <div className="gold-accent-line mb-6" />
          <h1 className="text-balance text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <div className="mt-4 text-lg text-slate-300 md:text-xl">{subtitle}</div>
          )}
        </div>
      </div>
    </section>
  );
}
