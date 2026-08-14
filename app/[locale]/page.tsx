import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { Workflow } from "@/components/sections/Workflow";
import { RiskSolutionBento } from "@/components/sections/RiskSolutionBento";
import { Capabilities } from "@/components/sections/Capabilities";
import { ContactManagersSection } from "@/components/sections/ContactManagersSection";

type Props = {
  params: { locale: string };
};

export default function HomePage({ params: { locale } }: Props) {
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <ProofStrip />
      <Capabilities />
      <RiskSolutionBento />
      <Workflow />
      <ContactManagersSection />
    </>
  );
}
