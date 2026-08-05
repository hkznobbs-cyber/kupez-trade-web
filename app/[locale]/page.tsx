import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/Hero";
import { Capabilities } from "@/components/sections/Capabilities";
import { CategoryShowcase } from "@/components/sections/CategoryShowcase";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { ContactSection } from "@/components/sections/ContactSection";

type Props = {
  params: { locale: string };
};

export default function HomePage({ params: { locale } }: Props) {
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <Capabilities />
      <CategoryShowcase />
      <WhyChooseUs />
      <ContactSection />
    </>
  );
}
