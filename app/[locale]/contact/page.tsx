import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui/PageHero";
import { ContactPageContent } from "@/components/sections/ContactPageContent";

type Props = {
  params: { locale: string };
};

export default async function ContactPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations("contactPage");

  return (
    <>
      <PageHero title={t("title")} subtitle={t("subtitle")} />
      <ContactPageContent />
    </>
  );
}
