import { SectionLabel } from "@/components/ui/SectionLabel";
import { SplitReveal } from "@/components/ui/SplitReveal";

type Props = {
  index: string;
  label: string;
  title: string;
  lead?: string;
  as?: "h1" | "h2";
};

export function Chapter({ index, label, title, lead, as = "h2" }: Props) {
  return (
    <div>
      <SectionLabel index={index}>{label}</SectionLabel>
      <SplitReveal
        as={as}
        text={title}
        className="chapter display mt-6 max-w-[16ch] text-[clamp(2.7rem,5.4vw,5rem)]"
      />
      {lead ? <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink/75">{lead}</p> : null}
    </div>
  );
}
