import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui/PageHero";
import { ComplianceContent } from "@/components/sections/ComplianceContent";

type Props = {
  params: { locale: string };
};

export default async function CompliancePage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations("compliancePage");

  return (
    <>
      <PageHero title={t("title")} subtitle={t("subtitle")} />
      <ComplianceContent />
    </>
  );
}
