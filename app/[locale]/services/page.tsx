import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui/PageHero";
import { ServicesPageContent } from "@/components/sections/ServicesPageContent";

type Props = {
  params: { locale: string };
};

export default async function ServicesPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations("servicesPage");

  return (
    <>
      <PageHero title={t("title")} subtitle={t("subtitle")} />
      <ServicesPageContent />
    </>
  );
}
