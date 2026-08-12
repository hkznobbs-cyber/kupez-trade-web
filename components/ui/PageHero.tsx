import { cn } from "@/lib/utils";
import { AmbientMeshBackground } from "@/components/ui/AmbientMeshBackground";

type PageHeroProps = {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  className?: string;
};

export function PageHero({ title, subtitle, eyebrow, className }: PageHeroProps) {
  return (
    <section className={cn("section-navy border-b border-slate-800/70", className)}>
      <AmbientMeshBackground variant="subtle" />
      <div className="hero-editorial-grid" aria-hidden />
      <div className="container relative mx-auto px-4 py-20 md:py-28">
        <div className="max-w-5xl">
          {eyebrow && <div className="accent-tag mb-3">{eyebrow}</div>}
          <div className="gold-accent-line mb-8" />
          <h1 className="text-balance text-5xl font-semibold leading-[0.98] text-slate-50 md:text-6xl lg:text-7xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 max-w-2xl border-l border-accent-gold/35 pl-5 text-base leading-relaxed text-slate-300 md:text-lg">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
