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
    <section className={cn("section-navy border-b border-zinc-800/70", className)}>
      <AmbientMeshBackground variant="subtle" />
      <div className="hero-editorial-grid" aria-hidden />
      <div className="max-w-7xl relative mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-5xl">
          {eyebrow && <div className="accent-tag mb-3">{eyebrow}</div>}
          <div className="gold-accent-line mb-8" />
          <h1 className="text-balance text-5xl font-semibold leading-[0.98] text-zinc-50 md:text-6xl lg:text-7xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-6 max-w-2xl border-l border-emerald-400/35 pl-5 text-base leading-relaxed text-zinc-300 md:text-lg">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
