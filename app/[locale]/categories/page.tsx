import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/ui/PageHero";
import { CategoriesContent } from "@/components/sections/CategoriesContent";

type Props = {
  params: { locale: string };
};

export default async function CategoriesPage({ params: { locale } }: Props) {
  setRequestLocale(locale);
  const t = await getTranslations("categoriesPage");

  return (
    <>
      <PageHero title={t("title")} subtitle={t("subtitle")} />
      <section className="section-light py-16 md:py-20">
        <div className="container mx-auto px-4">
          <CategoriesContent />
        </div>
      </section>
    </>
  );
}
