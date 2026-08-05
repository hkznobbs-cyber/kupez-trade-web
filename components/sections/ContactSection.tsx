import { getTranslations } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";

export async function ContactSection() {
  const t = await getTranslations("contactSection");

  return (
    <section className="section-light py-20 md:py-24" id="contact">
      <div className="container mx-auto px-4">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} />
        <div className="mx-auto max-w-2xl rounded-lg border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
