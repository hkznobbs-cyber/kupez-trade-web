import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { Workflow } from "@/components/sections/Workflow";
import { RiskSolutionBento } from "@/components/sections/RiskSolutionBento";
import { Capabilities } from "@/components/sections/Capabilities";
import { ContactManagersSection } from "@/components/sections/ContactManagersSection";
import { SceneGallery } from "@/components/sections/SceneGallery";
import { Bases } from "@/components/sections/Bases";

type Props = {
  params: { locale: string };
};

export default function HomePage({ params: { locale } }: Props) {
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <ProofStrip />
      <SceneGallery />
      <Capabilities />
      <RiskSolutionBento />
      <Workflow />
      <Bases />
      <ContactManagersSection />
    </>
  );
}
