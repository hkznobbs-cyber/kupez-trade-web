import { cn } from "@/lib/utils";

type Props = {
  index: string;
  children: React.ReactNode;
  className?: string;
};

/** Small mono section marker: (02) — Services */
export function SectionLabel({ index, children, className }: Props) {
  return (
    <p className={cn("label flex items-center gap-3", className)}>
      <span className="text-gold">({index})</span>
      <span aria-hidden className="h-px w-8 bg-current opacity-30" />
      <span>{children}</span>
    </p>
  );
}
